
'use server';

import { writeFile, readFile, stat, mkdir, unlink } from 'fs/promises';
import { join } from 'path';
import { revalidatePath } from 'next/cache';
import { classifyImage } from '@/ai/flows/classify-image-flow';
import { teamMembers } from '@/lib/team-data';
import { blogPosts } from '@/lib/blog-data';

// Helper function to check if a file/directory exists
async function pathExists(path: string) {
  try {
    await stat(path);
    return true;
  } catch (e) {
    return false;
  }
}

// Helper to find an existing image for a slug/slot, trying multiple extensions
function findExistingImage(directory: string, name: string): string | null {
    const extensions = ['png', 'jpg', 'jpeg', 'webp', 'gif'];
    for (const ext of extensions) {
        const fullPath = join(directory, `${name}.${ext}`);
        if (require('fs').existsSync(fullPath)) {
            return `/uploads/${name}.${ext}`;
        }
    }
    return null;
}


// Helper function to update a data file (like blog-data.ts)
async function updateDataFile(filePath: string, variableName: string, updatedData: any[]) {
    const originalContent = await readFile(filePath, 'utf-8');
    const stringifiedData = JSON.stringify(updatedData, null, 2);
    // This regex is designed to be more robust
    const regex = new RegExp(`(export const ${variableName}: [a-zA-Z<>_\\s]+\\[\\] =) ([\\s\\S]*?);`, 's');
    
    if (regex.test(originalContent)) {
        const newContent = originalContent.replace(regex, `$1 ${stringifiedData};`);
        await writeFile(filePath, newContent, 'utf-8');
    } else {
        console.warn(`Could not find variable declaration for "${variableName}" in ${filePath}. File not updated.`);
        // Fallback for safety, though less ideal
        const fallbackRegex = new RegExp(`(export const ${variableName})`, 's');
        if(!fallbackRegex.test(originalContent)){
           throw new Error(`Could not find variable declaration for "${variableName}" in ${filePath}`);
        }
    }
}

// Main consolidated upload action
export async function uploadFile(formData: FormData): Promise<{ success: boolean; message: string; path?: string; prompt?: string }> {
  const file = formData.get('file') as File | null;
  const prompt = formData.get('prompt') as string | undefined;
  const imageSlot = formData.get('imageSlot') as string | undefined;
  const teamMemberSlug = formData.get('teamMemberSlug') as string | undefined;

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
    
    if (!(await pathExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }
    
    // --- Slot-based Upload (Website Slots & Profile Photos) ---
    const designatedSlug = imageSlot || teamMemberSlug;
    if (designatedSlug) {
        let filename: string;
        let publicPath: string;
        let targetDir = uploadDir;
        
        // Remove old image if it exists with a different extension
        const oldImage = findExistingImage(uploadDir, designatedSlug);
        if (oldImage && oldImage.split('.').pop() !== extension) {
            await unlink(join(process.cwd(), 'public', oldImage));
        }

        if (designatedSlug === 'main-logo') {
            filename = 'logo.png'; // Force png for consistency
            targetDir = publicDir;
            publicPath = `/${filename}`;
        } else if (designatedSlug.startsWith('blog-')) {
            const slug = designatedSlug.replace('blog-', '');
            filename = `${slug}.${extension}`;
            publicPath = `/uploads/${filename}`;
            
            const postIndex = blogPosts.findIndex(p => p.slug === slug);
            if (postIndex > -1) {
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
             // Covers other website slots and team member profiles
            filename = `${designatedSlug}.${extension}`;
            publicPath = `/uploads/${filename}`;
        }
        
        const path = join(targetDir, filename);
        await writeFile(path, buffer);
        
        const message = `Successfully updated the image for: ${designatedSlug}.`;
        revalidatePath('/', 'layout'); // Revalidate all pages to be safe
        
        console.log(`File uploaded for slot '${designatedSlug}' to ${path}`);
        return { success: true, path: publicPath, message };
    }
    
    // --- AI-based Classification for general images ---
    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    const allMembers = await teamMembers();
    const classification = await classifyImage({
      photoDataUri: dataUri,
      teamMemberNames: allMembers.map(m => m.name),
      prompt: prompt
    });

    let finalFilename: string;
    let publicPath: string;
    let message: string;

    if (classification.imageType === 'qr-code') {
        const sanitizedPrompt = (prompt || 'qr').toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
        finalFilename = `qr-code-${sanitizedPrompt}-${Date.now()}.${extension}`;
        publicPath = `/uploads/${finalFilename}`;
        message = `AI classified image as QR code. Saved to ${publicPath}. You can now use this path.`;
    } else {
       // All other types are treated as general/project photos.
       // The AI is now instructed not to classify team photos as 'general'
       finalFilename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
       publicPath = `/uploads/${finalFilename}`;
       message = `AI classified image as general/project photo. Saved to ${publicPath}. Use the 'Website Image Slots' or 'Profile Photo' tabs for specific updates.`;
    }
    
    const path = join(uploadDir, finalFilename);
    await writeFile(path, buffer);

    revalidatePath('/admin/uploads');
    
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
