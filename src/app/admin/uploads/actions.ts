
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

  if (!file) {
    return { success: false, message: 'No file provided.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Use a unique filename to prevent overwrites, but keep the original extension
    const extension = file.name.split('.').pop();
    const filename = `${Date.now()}.${extension}`;
    
    // Define the upload directory path
    const uploadDir = join(process.cwd(), 'public', 'uploads');

    // Create the upload directory if it doesn't exist
    if (!(await dirExists(uploadDir))) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Write the file to the upload directory
    const path = join(uploadDir, filename);
    await writeFile(path, buffer);

    console.log(`File uploaded to ${path}`);
    return { success: true, path: `/uploads/${filename}` };

  } catch (error) {
    console.error('File upload error:', error);
    if (error instanceof Error) {
        return { success: false, message: `Upload failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred during file upload.' };
  }
}
