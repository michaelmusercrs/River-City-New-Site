
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { teamMembers, TeamMember } from '@/lib/team-data';

export async function updateTeamMember(formData: FormData) {
  const slug = formData.get('slug') as string;
  const name = formData.get('name') as string;
  const role = formData.get('role') as string;
  const altEmail = formData.get('altEmail') as string;
  const phone = formData.get('phone') as string;

  if (!slug || !name || !role || !altEmail || !phone) {
    return { success: false, message: 'All fields are required.' };
  }

  try {
    const filePath = path.join(process.cwd(), 'src', 'lib', 'team-data.ts');
    
    // Find the index of the member to update
    const memberIndex = teamMembers.findIndex(m => m.slug === slug);
    if (memberIndex === -1) {
      return { success: false, message: 'Team member not found.' };
    }

    // Create a new array with the updated member
    const updatedTeamMembers = [...teamMembers];
    updatedTeamMembers[memberIndex] = {
      ...updatedTeamMembers[memberIndex],
      name,
      role,
      altEmail,
      phone,
      // email is not on the form, keep it consistent with altEmail for now
      email: altEmail 
    };

    // This is a simplified way to write back to the file.
    // In a real application, this would be a database call.
    // WARNING: This approach is not safe for concurrent writes.
    const fileContent = `
export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  altEmail: string;
}

export const teamMembers: TeamMember[] = ${JSON.stringify(updatedTeamMembers, null, 2)};

export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector'];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}
    `.trim();

    await fs.writeFile(filePath, fileContent, 'utf-8');

    revalidatePath('/admin/profiles');
    revalidatePath('/team');
    revalidatePath(`/team/${slug}`);

    return { success: true, message: 'Profile updated successfully.' };

  } catch (error) {
    console.error('Failed to update team member:', error);
    if(error instanceof Error) {
        return { success: false, message: `Update failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}
