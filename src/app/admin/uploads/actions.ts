
'use server';

import { writeFile, readFile } from 'fs/promises';
import { join } from 'path';
import { stat, mkdir } from 'fs/promises';
import { classifyImage } from '@/ai/flows/classify-image-flow';
import { teamMembers } from '@/lib/team-data';
import { blogPosts } from '@/lib/blog-data';
import { revalidatePath } from 'next/cache';

// Helper function to check if a directory exists
async function dirExists(path: string) {
  try {
    await stat(path);
    return true;
  } catch (e) {
    return false;
  }
}

// Helper function to update a data file (like blog-data.ts)
async function updateDataFile(filePath: string, variableName: string, updatedData: any[]) {
    const originalContent = await readFile(filePath, 'utf-8');
    const stringifiedData = JSON.stringify(updatedData, null, 2);
    const regex = new RegExp(`(export const ${variableName}: .*?[]] =) ([\\s\\S]*?);`, 's');
    
    if (regex.test(originalContent)) {
        const newContent = originalContent.replace(regex, `$1 ${stringifiedData};`);
        await writeFile(filePath, newContent, 'utf-8');
    } else {
        throw new Error(`Could not find variable declaration for "${variableName}" in ${filePath}`);
    }
}


export async function uploadFile(formData: FormData) {
  const file = formData.get('file') as File | null;
  const prompt = formData.get('prompt') as string | undefined;
  const imageSlot = formData.get('imageSlot') as string | undefined;

  if (!file) {
    return { success: false, message: 'No file provided.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const extension = file.name.split('.').pop()?.toLowerCase() || 'png';
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'webp', 'gif'];
    if (!allowedExtensions.includes(extension)) {
        return { success: false, message: `Invalid file type. Please upload one of: ${allowedExtensions.join(', ')}` };
    }

    const uploadDir = join(process.cwd(), 'public', 'uploads');
    const publicDir = join(process.cwd(), 'public');
    
    if (!(await dirExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }

    // --- Website Image Slot Upload Logic ---
    if (imageSlot) {
        let filename: string;
        let publicPath: string;
        let targetDir = uploadDir;
        
        if (imageSlot === 'main-logo') {
            filename = 'logo.png';
            targetDir = publicDir;
            publicPath = `/${filename}`;
        } else if (imageSlot.startsWith('blog-')) {
            const slug = imageSlot.replace('blog-', '');
            const postIndex = blogPosts.findIndex(p => p.slug === slug);
            if (postIndex > -1) {
                filename = `${slug}.${extension}`;
                publicPath = `/uploads/${filename}`;
                
                const updatedBlogPosts = [...blogPosts];
                updatedBlogPosts[postIndex].image = publicPath;
                
                const blogDataPath = join(process.cwd(), 'src', 'lib', 'blog-data.ts');
                await updateDataFile(blogDataPath, 'blogPosts', updatedBlogPosts);
                revalidatePath('/blog');
                revalidatePath(`/blog/${slug}`);
            } else {
                 return { success: false, message: `Blog post with slug '${slug}' not found.` };
            }
        } else {
            // All other slots are just named files in /uploads
            filename = `${imageSlot}.${extension}`;
            publicPath = `/uploads/${filename}`;
        }
        
        const path = join(targetDir, filename);
        await writeFile(path, buffer);
        
        const message = `Successfully updated the image for slot: ${imageSlot}.`;
        
        // Revalidate all pages to be safe
        revalidatePath('/', 'layout');
        
        console.log(`File uploaded for slot '${imageSlot}' to ${path}`);
        return { success: true, path: publicPath, message };
    }
    
    // --- Profile Photo Upload Logic (direct from profile tab) ---
    const teamMemberSlug = formData.get('teamMemberSlug') as string | undefined;
    if (teamMemberSlug) {
        const filename = `${teamMemberSlug}.${extension}`;
        const path = join(uploadDir, filename);
        await writeFile(path, buffer);
        
        const member = teamMembers.find(m => m.slug === teamMemberSlug);
        const message = `Successfully uploaded new profile photo for ${member?.name || teamMemberSlug}.`;
        
        revalidatePath('/team');
        revalidatePath(`/team/${teamMemberSlug}`);
        revalidatePath('/admin/profiles');
        
        console.log(`File uploaded to ${path}`);
        return { success: true, path: `/uploads/${filename}`, message };
    }

    // --- AI-based Classification for general images ---
    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    const classification = await classifyImage({
      photoDataUri: dataUri,
      teamMemberNames: teamMembers.map(m => m.name),
      prompt: prompt
    });

    let finalFilename: string;
    let publicPath: string;
    let message: string;
    
    if (classification.imageType === 'qr-code') {
        if (prompt) {
            const sanitizedPrompt = prompt.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
            finalFilename = `qr-code-${sanitizedPrompt}.${extension}`;
        } else {
            finalFilename = `qr-code-${Date.now()}.${extension}`;
        }
        publicPath = `/uploads/${finalFilename}`;
        message = `AI classified image as a QR code. Saved as ${finalFilename} in /uploads.`;
    } else {
       // All other types are treated as general.
       finalFilename = `${Date.now()}-${file.name}`;
       publicPath = `/uploads/${finalFilename}`;
       message = `AI classified image as a general/project photo and saved to uploads. Use the 'Website Image Slots' or 'Profile Photo' tabs for specific image updates.`;
    }
    
    const path = join(uploadDir, finalFilename);
    await writeFile(path, buffer);

    revalidatePath('/');
    
    console.log(`File uploaded to ${path}`);
    return { success: true, path: publicPath, message, prompt: `Uploaded to ${publicPath}. Use this path in your code to reference the image.` };

  } catch (error) {
    console.error('File upload error:', error);
    if (error instanceof Error) {
        return { success: false, message: `Upload failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred during file upload.' };
  }
}
