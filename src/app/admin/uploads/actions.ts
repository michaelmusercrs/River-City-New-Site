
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

  if (!file) {
    return { success: false, message: 'No file provided.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;

    const classification = await classifyImage({
      photoDataUri: dataUri,
      teamMemberNames: teamMembers.map(m => m.name),
      prompt: prompt
    });

    let filename: string;
    let uploadDir: string;
    let publicPath: string;
    let message: string;

    const extension = file.name.split('.').pop() || 'png';
    const uploadBaseDir = join(process.cwd(), 'public');

    if (classification.imageType === 'logo') {
        uploadDir = join(uploadBaseDir, 'uploads');
        // If prompt suggests it's the main logo, overwrite logo.png
        if (prompt?.toLowerCase().includes('main')) {
            filename = `logo.png`;
            uploadDir = uploadBaseDir; // Save at the root of public
            publicPath = `/${filename}`;
            message = `AI classified image as a main company logo and updated logo.png.`;
        } else {
            // Otherwise, save it in uploads with its original name
            filename = file.name;
            publicPath = `/uploads/${filename}`;
            message = `AI classified image as a logo. Saved as ${filename} in /uploads.`;
        }
    } else if (classification.imageType === 'qr-code') {
        uploadDir = join(uploadBaseDir, 'uploads');
        if (prompt) {
            // Sanitize prompt to create a filename
            const sanitizedPrompt = prompt.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
            filename = `qr-code-${sanitizedPrompt}.${extension}`;
        } else {
            filename = `qr-code-${Date.now()}.${extension}`;
        }
        publicPath = `/uploads/${filename}`;
        message = `AI classified image as a QR code. Saved as ${filename} in /uploads.`;
    }
    else {
      uploadDir = join(uploadBaseDir, 'uploads');
      
      if (classification.imageType === 'team-profile' && classification.teamMemberName) {
        const member = teamMembers.find(m => m.name === classification.teamMemberName);
        if (member) {
          filename = `${member.slug}.${extension}`;
          message = `AI classified image as a profile for ${member.name}.`;
        } else {
           filename = `${Date.now()}-${file.name}`;
           message = `AI identified a person, but they didn't match a known team member. Saved as general image.`;
        }
      } else {
         filename = `${Date.now()}-${file.name}`;
         if(classification.imageType === 'team-profile'){
            message = `AI identified a person, but didn't provide a name. Saved as general image.`
         } else {
            message = `AI classified image as a general/project photo.`
         }
      }
      publicPath = `/uploads/${filename}`;
    }

    if (!(await dirExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }

    const path = join(uploadDir, filename);
    await writeFile(path, buffer);

    // Revalidate paths to ensure new images are picked up
    revalidatePath('/team');
    revalidatePath('/team/[slug]', 'page');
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
