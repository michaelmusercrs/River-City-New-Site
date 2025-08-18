
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { teamMembers, TeamMember, dataDirectory } from '@/lib/team-data';


export async function updateTeamMember(formData: FormData) {
  const slug = formData.get('slug') as string;
  const name = formData.get('name') as string;
  const category = formData.get('category') as TeamMember['category'];
  const position = formData.get('position') as string;
  const altEmail = formData.get('altEmail') as string;
  const phone = formData.get('phone') as string;
  const displayOrder = formData.get('displayOrder') as string;
  const bio = formData.get('bio') as string;
  const region = formData.get('region') as string | undefined;
  const launchDate = formData.get('launchDate') as string | undefined;

  if (!slug || !name || !category || !position || !altEmail || !phone || !displayOrder || !bio) {
    return { success: false, message: 'All fields are required.' };
  }

  try {
    const allMembers = await teamMembers();
    const memberIndex = allMembers.findIndex(m => m.slug === slug);
    if (memberIndex === -1) {
      return { success: false, message: 'Team member not found.' };
    }

    const updatedMemberData: TeamMember = {
      ...allMembers[memberIndex],
      name,
      category,
      position,
      altEmail,
      phone,
      displayOrder: parseInt(displayOrder, 10),
      bio,
      email: altEmail, // Keep email in sync with altEmail
      region: category === 'Regional Partner' ? region : undefined,
      launchDate: category === 'Regional Partner' ? launchDate : undefined,
    };
    
    const filePath = path.join(dataDirectory, `${slug}.json`);
    await fs.writeFile(filePath, JSON.stringify(updatedMemberData, null, 2), 'utf-8');


    revalidatePath('/admin/profiles', 'layout');
    revalidatePath('/team', 'layout');
    revalidatePath(`/team/${slug}`, 'layout');


    return { success: true, message: 'Profile updated successfully.' };

  } catch (error) {
    console.error('Failed to update team member:', error);
    if(error instanceof Error) {
        return { success: false, message: `Update failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}
