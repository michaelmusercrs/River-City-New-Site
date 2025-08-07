
'use server';

import { writeFile } from 'fs/promises';
import { join } from 'path';
import { stat, mkdir } from 'fs/promises';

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
  const file = formData.get('file') as File;
  const imageType = formData.get('imageType') as string;
  const teamMemberSlug = formData.get('teamMemberSlug') as string;

  if (!file) {
    return { success: false, message: 'No file provided.' };
  }
  if (!imageType) {
    return { success: false, message: 'No image type specified.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let filename: string;
    let uploadDir: string;
    let publicPath: string;

    const extension = file.name.split('.').pop() || 'png';

    if (imageType === 'logo') {
      filename = `logo.png`;
      uploadDir = join(process.cwd(), 'public');
      publicPath = `/${filename}`;
    } else {
      uploadDir = join(process.cwd(), 'public', 'uploads');
      
      if (imageType === 'team-profile') {
        if (!teamMemberSlug) {
          return { success: false, message: 'No team member selected for profile photo.' };
        }
        filename = `${teamMemberSlug}.${extension}`;
      } else {
        filename = `${Date.now()}.${extension}`;
      }
      publicPath = `/uploads/${filename}`;
    }

    // Create the upload directory if it doesn't exist
    if (!(await dirExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Write the file to the upload directory
    const path = join(uploadDir, filename);
    await writeFile(path, buffer);

    console.log(`File uploaded to ${path}`);
    return { success: true, path: publicPath };

  } catch (error) {
    console.error('File upload error:', error);
    if (error instanceof Error) {
        return { success: false, message: `Upload failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred during file upload.' };
  }
}
