
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { teamMembers, TeamMember } from '@/lib/team-data';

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
    const filePath = path.join(process.cwd(), 'src', 'lib', 'team-data.ts');
    
    const memberIndex = teamMembers.findIndex(m => m.slug === slug);
    if (memberIndex === -1) {
      return { success: false, message: 'Team member not found.' };
    }

    const updatedTeamMembers = [...teamMembers];
    const updatedMember: TeamMember = {
      ...updatedTeamMembers[memberIndex],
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
    updatedTeamMembers[memberIndex] = updatedMember;

    const fileContent = `
export interface TeamMember {
  slug: string;
  name: string;
  category: 'Leadership' | 'Regional Partner' | 'Office' | 'Production';
  position: string;
  phone: string;
  email: string;
  altEmail: string;
  displayOrder: number;
  bio: string;
  region?: string;
  launchDate?: string;
}

export const teamCategories = ['Leadership', 'Regional Partner', 'Office', 'Production'] as const;

export const teamPositions: Record<typeof teamCategories[number], string[]> = {
    Leadership: ['Owner'],
    'Regional Partner': ['Founding Partner'],
    Office: ['Office Manager', 'Admin', 'Operations', 'Customer Service'],
    Production: ['Production Manager', 'Sales Inspector', 'Quality Control', 'Insurance Specialist']
};


export const teamMembers: TeamMember[] = ${JSON.stringify(updatedTeamMembers, null, 2)};


export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}

// Legacy role mapping for backward compatibility if needed elsewhere
export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector', 'Quality Control', 'Regional Partner'];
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

    