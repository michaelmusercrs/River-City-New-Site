
'use server';

import { writeFile } from 'fs/promises';
import { join } from 'path';
import { stat, mkdir } from 'fs/promises';
import { classifyImage } from '@/ai/flows/classify-image-flow';
import { teamMembers } from '@/lib/team-data';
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

export async function uploadFile(formData: FormData) {
  const file = formData.get('file') as File | null;
  const prompt = formData.get('prompt') as string | undefined;
  const teamMemberSlug = formData.get('teamMemberSlug') as string | undefined;

  if (!file) {
    return { success: false, message: 'No file provided.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const extension = file.name.split('.').pop() || 'png';
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    
    // Ensure the upload directory exists
    if (!(await dirExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }

    // --- Direct Team Member Photo Upload Logic ---
    if (teamMemberSlug) {
        const filename = `${teamMemberSlug}.${extension}`;
        const path = join(uploadDir, filename);
        await writeFile(path, buffer);
        
        const member = teamMembers.find(m => m.slug === teamMemberSlug);
        const message = `Successfully uploaded new profile photo for ${member?.name || teamMemberSlug}.`;
        
        // Revalidate paths to ensure new images are picked up
        revalidatePath('/team');
        revalidatePath(`/team/${teamMemberSlug}`);
        revalidatePath('/admin/profiles');
        
        console.log(`File uploaded to ${path}`);
        return { success: true, path: `/uploads/${filename}`, message };
    }

    // --- AI-based Classification for other image types ---
    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    const classification = await classifyImage({
      photoDataUri: dataUri,
      teamMemberNames: teamMembers.map(m => m.name),
      prompt: prompt
    });

    let filename: string;
    let publicPath: string;
    let message: string;
    let finalUploadDir = uploadDir; // Default to /public/uploads
    const uploadBaseDir = join(process.cwd(), 'public');

    if (classification.imageType === 'logo') {
        if (prompt?.toLowerCase().includes('main')) {
            filename = `logo.png`;
            finalUploadDir = uploadBaseDir; // Save at the root of public
            publicPath = `/${filename}`;
            message = `AI classified image as a main company logo and updated logo.png.`;
        } else {
            filename = file.name;
            publicPath = `/uploads/${filename}`;
            message = `AI classified image as a logo. Saved as ${filename} in /uploads.`;
        }
    } else if (classification.imageType === 'qr-code') {
        if (prompt) {
            const sanitizedPrompt = prompt.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
            filename = `qr-code-${sanitizedPrompt}.${extension}`;
        } else {
            filename = `qr-code-${Date.now()}.${extension}`;
        }
        publicPath = `/uploads/${filename}`;
        message = `AI classified image as a QR code. Saved as ${filename} in /uploads.`;
    } else {
       // All other types, including 'team-profile' not uploaded via dropdown, are treated as general.
       filename = `${Date.now()}-${file.name}`;
       publicPath = `/uploads/${filename}`;
       message = `AI classified image as a general/project photo. Team photos should be uploaded via the 'Profile Photo' tab.`;
    }
    
    // Ensure the final directory exists (for main logo case)
    if (!(await dirExists(finalUploadDir))) {
      await mkdir(finalUploadDir, { recursive: true });
    }

    const path = join(finalUploadDir, filename);
    await writeFile(path, buffer);

    // Revalidate paths to ensure new images are picked up
    revalidatePath('/');
    
    console.log(`File uploaded to ${path}`);
    return { success: true, path: publicPath, message };

  } catch (error) {
    console.error('File upload error:', error);
    if (error instanceof Error) {
        return { success: false, message: `Upload failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred during file upload.' };
  }
}
