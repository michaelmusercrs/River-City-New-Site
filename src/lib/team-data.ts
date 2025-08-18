
import { promises as fs } from 'fs';
import path from 'path';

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

export const dataDirectory = path.join(process.cwd(), 'src', 'data');

export const teamCategories = ['Leadership', 'Regional Partner', 'Office', 'Production'] as const;

export const teamPositions: Record<typeof teamCategories[number], string[]> = {
    Leadership: ['President', 'Vice President'],
    'Regional Partner': ['Regional Partner'],
    Office: ['Office Manager', 'Admin', 'Operations', 'Customer Service', 'Marketing Director'],
    Production: ['Production Manager', 'Sales Inspector', 'Quality Control', 'Insurance Specialist']
};

// A cache to prevent reading files on every request in a server environment.
let _teamMembersCache: TeamMember[] | null = null;

export async function teamMembers(): Promise<TeamMember[]> {
  if (process.env.NODE_ENV === 'development' || !_teamMembersCache) {
      const membersDir = path.join(dataDirectory, 'members');
      const filenames = await fs.readdir(membersDir);
      const membersData = await Promise.all(
          filenames.map(async (filename) => {
              const filePath = path.join(membersDir, filename);
              const fileContents = await fs.readFile(filePath, 'utf8');
              if (filename.endsWith('.json')) {
                  return JSON.parse(fileContents);
              }
              return null;
          })
      );
      _teamMembersCache = membersData.filter(Boolean) as TeamMember[];
  }
  return _teamMembersCache;
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | undefined> {
  const allMembers = await teamMembers();
  return allMembers.find((member) => member.slug === slug);
}
