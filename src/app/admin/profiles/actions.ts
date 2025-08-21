
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { TeamMember, dataDirectory, teamMembers as getAllTeamMembers, clearTeamMembersCache } from '@/lib/team-data';
import { stat, unlink } from 'fs/promises';

// Helper function to check if a file exists
async function pathExists(path: string) {
  try {
    await stat(path);
    return true;
  } catch (e) {
    return false;
  }
}

async function updateTeamMemberDisplayOrder(updatedMember: TeamMember, allMembers: TeamMember[]) {
  const { slug, category, displayOrder: newOrder } = updatedMember;

  // Get all members within the same category
  const membersInCategory = allMembers
    .filter(m => m.category === category && m.slug !== slug)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  // Clamp the new order to be within the valid range for that category (1 to category member count)
  let clampedOrder = Math.max(1, Math.min(newOrder, membersInCategory.length + 1));
  updatedMember.displayOrder = clampedOrder;

  // Insert the updated member at its new position
  membersInCategory.splice(clampedOrder - 1, 0, updatedMember);

  // Re-assign sequential displayOrder values to all members in the category
  const finalMembersInCategory = membersInCategory.map((member, index) => ({
    ...member,
    displayOrder: index + 1,
  }));

  // Write updates to all JSON files for the affected category
  await Promise.all(
    finalMembersInCategory.map(member => {
      const filePath = path.join(dataDirectory, `${member.slug}.json`);
      return fs.writeFile(filePath, JSON.stringify(member, null, 2), 'utf-8');
    })
  );
}


export async function updateTeamMember(formData: FormData) {
  const slug = formData.get('slug') as string;
  const name = formData.get('name') as string;
  const category = formData.get('category') as TeamMember['category'];
  const position = formData.get('position') as string;
  const altEmail = formData.get('altEmail') as string | null;
  const phone = formData.get('phone') as string | null;
  const displayOrder = formData.get('displayOrder') as string;
  const bio = formData.get('bio') as string;
  const region = formData.get('region') as string | undefined;
  const launchDate = formData.get('launchDate') as string | undefined;
  
  const projectPhotosData = formData.get('projectPhotos') as string;


  if (!slug || !name || !category || !position || !displayOrder) {
    return { success: false, message: 'Name, category, position, and display order are required.' };
  }

  try {
    const allMembers = await getAllTeamMembers();
    const existingData = allMembers.find(m => m.slug === slug);

    if (!existingData) {
      return { success: false, message: 'Team member not found.' };
    }
    
    const categoryChanged = existingData.category !== category;

    const updatedMemberData: TeamMember = {
      ...existingData,
      name,
      category,
      position,
      altEmail: altEmail || '',
      phone: phone || '',
      displayOrder: parseInt(displayOrder, 10),
      bio: bio || '',
      email: altEmail || '', // Keep email in sync with altEmail
      region: category === 'Regional Partner' ? region : undefined,
      launchDate: category === 'Regional Partner' ? launchDate : undefined,
      projectPhotos: projectPhotosData ? JSON.parse(projectPhotosData) : existingData.projectPhotos || [],
    };
    
    await updateTeamMemberDisplayOrder(updatedMemberData, allMembers);
    
    if (categoryChanged) {
        // If the category changed, we also need to re-sequence the OLD category
        const oldCategoryMembers = allMembers
            .filter(m => m.category === existingData.category && m.slug !== slug)
            .sort((a,b) => a.displayOrder - b.displayOrder);
        
        const finalOldCategoryMembers = oldCategoryMembers.map((member, index) => ({
            ...member,
            displayOrder: index + 1,
        }));
        
        await Promise.all(
            finalOldCategoryMembers.map(member => {
              const filePath = path.join(dataDirectory, `${member.slug}.json`);
              return fs.writeFile(filePath, JSON.stringify(member, null, 2), 'utf-8');
            })
        );
    }


    // Clear the server-side cache after updating the data
    clearTeamMembersCache();

    revalidatePath('/admin/profiles', 'layout');
    revalidatePath('/team', 'layout');
    revalidatePath(`/team/${slug}`, 'page');
    revalidatePath('/admin/profiles/edit/[slug]', 'page');


    return { success: true, message: 'Profile updated successfully.' };

  } catch (error) {
    console.error('Failed to update team member:', error);
    if(error instanceof Error) {
        return { success: false, message: `Update failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}


export async function uploadProfileImage(formData: FormData): Promise<{ success: boolean; message: string; path?: string }> {
  const file = formData.get('file') as File | null;
  const slug = formData.get('slug') as string;
  const imageType = formData.get('imageType') as 'profile' | 'truck';

  if (!file || !slug || !imageType) {
    return { success: false, message: 'Missing file, slug, or image type.' };
  }
  
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const extension = file.name.split('.').pop()?.toLowerCase() || 'png';
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    const filenameBase = imageType === 'profile' ? slug : `${slug}-truck`;
    const newFilename = `${filenameBase}.${extension}`;
    const newPath = path.join(uploadDir, newFilename);
    const publicPath = `/uploads/${newFilename}`;

    // Find and delete any existing image for this slot, regardless of extension
    const extensions = ['png', 'jpg', 'jpeg', 'webp'];
    for (const ext of extensions) {
      if (ext !== extension) {
        const oldFilePath = path.join(uploadDir, `${filenameBase}.${ext}`);
        if (await pathExists(oldFilePath)) {
           await unlink(oldFilePath);
        }
      }
    }

    // Update the member's JSON file
    const memberFilePath = path.join(dataDirectory, `${slug}.json`);
    const memberData = JSON.parse(await fs.readFile(memberFilePath, 'utf-8')) as TeamMember;

    if(imageType === 'profile') {
        memberData.profileImage = publicPath;
    } else {
        memberData.truckImage = publicPath;
    }

    await fs.writeFile(memberFilePath, JSON.stringify(memberData, null, 2), 'utf-8');
    await fs.writeFile(newPath, buffer);
    
    // Clear the server-side cache after updating the data
    clearTeamMembersCache();

    revalidatePath(`/team/${slug}`, 'page');
    revalidatePath('/admin/profiles', 'layout');
    revalidatePath('/admin/profiles/edit/[slug]', 'page');

    return { success: true, message: `${imageType === 'profile' ? 'Profile' : 'Truck'} image updated.`, path: publicPath };
  } catch (error) {
    console.error(`Failed to upload ${imageType} image:`, error);
    if(error instanceof Error) {
        return { success: false, message: `Upload failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred during upload.' };
  }
}

export async function deleteProjectPhoto(slug: string, photoUrl: string) {
    try {
        const memberFilePath = path.join(dataDirectory, `${slug}.json`);
        const memberData = JSON.parse(await fs.readFile(memberFilePath, 'utf-8')) as TeamMember;

        // Remove from data
        memberData.projectPhotos = memberData.projectPhotos?.filter(p => p.url !== photoUrl) || [];
        await fs.writeFile(memberFilePath, JSON.stringify(memberData, null, 2), 'utf-8');
        
        // Remove from file system
        const photoPath = path.join(process.cwd(), 'public', photoUrl);
        if (await pathExists(photoPath)) {
            await unlink(photoPath);
        }

        // Clear the server-side cache after updating the data
        clearTeamMembersCache();

        revalidatePath(`/team/${slug}`, 'page');
        return { success: true, message: 'Project photo deleted.' };
    } catch (error) {
        console.error('Failed to delete project photo:', error);
        if(error instanceof Error) {
            return { success: false, message: `Deletion failed: ${error.message}` };
        }
        return { success: false, message: 'An unknown error occurred.' };
    }
}
