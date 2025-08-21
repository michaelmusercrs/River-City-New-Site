
import { promises as fs } from 'fs';
import path from 'path';

export interface ProjectPhoto {
  url: string;
  description: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  category: 'In Loving Memory' | 'Leadership' | 'Regional Partner' | 'Office' | 'Production' | 'Partners & Advisors';
  position: string;
  phone: string;
  email: string;
  altEmail: string;
  displayOrder: number;
  bio: string;
  tagline?: string;
  region?: string;
  launchDate?: string;
  gameUrl?: string;
  profileImage?: string;
  truckImage?: string;
  projectPhotos?: ProjectPhoto[];
}

export const dataDirectory = path.join(process.cwd(), 'src', 'data', 'members');

export const teamCategories: readonly TeamMember['category'][] = ['Leadership', 'Regional Partner', 'Office', 'Production', 'Partners & Advisors', 'In Loving Memory'] as const;

export const teamPositions: Record<TeamMember['category'], string[]> = {
    'In Loving Memory': ['The Heart of the Family'],
    Leadership: ['President', 'Vice President'],
    'Partners & Advisors': ['Strategic Advisor', 'Motivational Partner'],
    'Regional Partner': ['Regional Partner'],
    Office: ['Office Manager', 'Admin', 'Operations', 'Customer Service', 'Marketing Director'],
    Production: ['Production Manager', 'Sales Inspector', 'Quality Control', 'Insurance Specialist', 'Materials Manager']
};

// A cache to prevent reading files on every request in a server environment.
let _teamMembersCache: TeamMember[] | null = null;

// Function to clear the cache. To be called after any update.
export function clearTeamMembersCache() {
  _teamMembersCache = null;
}

export async function teamMembers(): Promise<TeamMember[]> {
  // In development, always re-read to ensure fresh data. In production, use cache unless cleared.
  if (process.env.NODE_ENV === 'development' || !_teamMembersCache) {
      const filenames = await fs.readdir(dataDirectory);
      const membersData = await Promise.all(
          filenames.map(async (filename) => {
              if (filename.endsWith('.json')) {
                const filePath = path.join(dataDirectory, filename);
                const fileContents = await fs.readFile(filePath, 'utf8');
                return JSON.parse(fileContents);
              }
              return null;
          })
      );
      const validMembers = membersData.filter(Boolean) as TeamMember[];
      _teamMembersCache = validMembers.sort((a, b) => a.displayOrder - b.displayOrder);
  }
  return _teamMembersCache;
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | undefined> {
  const allMembers = await teamMembers();
  return allMembers.find((member) => member.slug === slug);
}
