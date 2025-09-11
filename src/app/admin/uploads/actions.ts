

'use server';

import { writeFile, readFile, stat, mkdir, unlink } from 'fs/promises';
import { join } from 'path';
import { revalidatePath } from 'next/cache';
import { classifyImage } from '@/ai/flows/classify-image-flow';
import { dataDirectory, clearTeamMembersCache, type TeamMember } from '@/lib/team-data';
import { blogPosts, type BlogPost } from '@/lib/blog-data';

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
async function findExistingImage(directory: string, name: string): Promise<string | null> {
    const extensions = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'tiff', 'ico'];
    for (const ext of extensions) {
        const fullPath = join(directory, `${name}.${ext}`);
        if (await pathExists(fullPath)) {
            return fullPath;
        }
    }
    return null;
}


// Helper function to update a data file (like blog-data.ts)
async function updateDataFile(filePath: string, updatedData: BlogPost[]) {
    const fileContent = `
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  image: string;
  data_ai_hint: string;
  content: string;
  excerpt: string;
}

export const blogPosts: BlogPost[] = ${JSON.stringify(updatedData, null, 2)};
`.trim();

    await writeFile(filePath, fileContent, 'utf-8');
}

// Main consolidated upload action
export async function uploadFile(formData: FormData): Promise<{ success: boolean; message: string; path?: string; prompt?: string }> {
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
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'tiff', 'ico', 'pdf', 'doc', 'docx', 'mp4'];
    if (!allowedExtensions.includes(extension)) {
        return { success: false, message: `Invalid file type. Please upload one of: ${allowedExtensions.join(', ')}` };
    }

    const uploadDir = join(process.cwd(), 'public', 'uploads');
    const publicDir = join(process.cwd(), 'public');
    
    if (!(await pathExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }
    
    // --- Slot-based Upload (Website Slots & Blog Posts) ---
    if (imageSlot && imageSlot !== 'general-purpose') {
        let filename: string;
        let publicPath: string;
        let targetDir = uploadDir;
        let slotName = imageSlot;
        
        // Handle Team Member profile images specifically
        if (imageSlot.startsWith('profile-')) {
            const slug = imageSlot.replace('profile-', '');
            slotName = slug; // The base filename for the member is their slug
            const memberFilePath = join(dataDirectory, `${slug}.json`);

            if (!await pathExists(memberFilePath)) {
                 return { success: false, message: `Team member with slug '${slug}' not found.` };
            }
            
            const oldImageFullPath = await findExistingImage(uploadDir, slotName);
            if (oldImageFullPath) {
                await unlink(oldImageFullPath);
            }
            
            filename = `${slotName}.${extension}`;
            publicPath = `/uploads/${filename}`;
            const memberData = JSON.parse(await readFile(memberFilePath, 'utf-8')) as TeamMember;
            memberData.profileImage = publicPath;
            await writeFile(memberFilePath, JSON.stringify(memberData, null, 2), 'utf-8');
            clearTeamMembersCache();

            revalidatePath('/team', 'layout');
            revalidatePath(`/team/${slug}`, 'page');
            revalidatePath('/admin/profiles', 'layout');
             const path = join(targetDir, filename);
            await writeFile(path, buffer);
            
            const message = `Successfully updated the profile image for: ${memberData.name}.`;
            revalidatePath('/', 'layout'); // Revalidate all pages to be safe
            
            console.log(`File uploaded for slot '${imageSlot}' to ${path}`);
            return { success: true, path: publicPath, message };
        }

        const oldImageFullPath = await findExistingImage(uploadDir, slotName);
        if (oldImageFullPath) {
            await unlink(oldImageFullPath);
        }

        if (imageSlot === 'main-logo') {
            filename = 'logo.png'; // Force png for consistency
            targetDir = publicDir;
            publicPath = `/${filename}`;
        } else if (imageSlot.startsWith('blog-')) {
            const slug = imageSlot.replace('blog-', '');
            filename = `${imageSlot}.${extension}`; // e.g. blog-choosing-a-roof.png
            publicPath = `/uploads/${filename}`;
            
            const postIndex = blogPosts.findIndex(p => p.slug === slug);
            if (postIndex > -1) {
                const updatedBlogPosts = [...blogPosts];
                updatedBlogPosts[postIndex].image = publicPath;
                const blogDataPath = join(process.cwd(), 'src', 'lib', 'blog-data.ts');
                await updateDataFile(blogDataPath, updatedBlogPosts);
                revalidatePath('/blog');
                revalidatePath(`/blog/${slug}`);
            } else {
                 return { success: false, message: `Blog post with slug '${slug}' not found.` };
            }
        } else {
             // Covers other website slots e.g. 'about-owners' and the new profile slots
            filename = `${slotName}.${extension}`;
            publicPath = `/uploads/${filename}`;
        }
        
        const path = join(targetDir, filename);
        await writeFile(path, buffer);
        
        const message = `Successfully updated the image for: ${imageSlot}.`;
        revalidatePath('/', 'layout'); // Revalidate all pages to be safe
        
        console.log(`File uploaded for slot '${imageSlot}' to ${path}`);
        return { success: true, path: publicPath, message };
    }
    
    // --- AI-based Classification for general images ---
    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    const classification = await classifyImage({
      photoDataUri: dataUri,
      prompt: prompt,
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
       finalFilename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
       publicPath = `/uploads/${finalFilename}`;
       message = `AI classified image as general/project photo. Saved to ${publicPath}. Use the 'Website Image Slots' tab for specific updates.`;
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
