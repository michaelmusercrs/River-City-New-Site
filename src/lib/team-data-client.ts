
// This file is intended for client-side usage only.
// It imports the raw data from JSON files, avoiding any 'fs' module dependency.

import type { TeamMember, ProjectPhoto } from './team-data';
import aaronB from '@/data/members/aaron-b.json';
import aaron from '@/data/members/aaron.json';
import bart from '@/data/members/bart.json';
import boston from '@/data/members/boston.json';
import brendon from '@/data/members/brendon.json';
import chrisMuse from '@/data/members/chris-muse.json';
import dannyRayMuse from '@/data/members/danny-ray-muse.json';
import destin from '@/data/members/destin.json';
import greg from '@/data/members/greg.json';
import hunter from '@/data/members/hunter.json';
import john from '@/data/members/john.json';
import michaelMuse from '@/data/members/michael-muse.json';
import rick from '@/data/members/rick.json';
import rudy from '@/data/members/rudy.json';
import saraHill from '@/data/members/sara-hill.json';
import tae from '@/data/members/tae.json';
import tia from '@/data/members/tia.json';
import travis from '@/data/members/travis.json';

export type { TeamMember, ProjectPhoto };

export const teamMembers: TeamMember[] = [
  aaronB,
  aaron,
  bart,
  boston,
  brendon,
  chrisMuse,
  dannyRayMuse,
  destin,
  greg,
  hunter,
  john,
  michaelMuse,
  rick,
  rudy,
  saraHill,
  tae,
  tia,
  travis,
].map(member => member as TeamMember);


export const teamCategories: readonly TeamMember['category'][] = ['In Loving Memory', 'Leadership', 'Regional Partner', 'Office', 'Production'] as const;

export const teamPositions: Record<TeamMember['category'], string[]> = {
    'In Loving Memory': ['The Heart of the Family'],
    Leadership: ['President', 'Vice President'],
    'Regional Partner': ['Regional Partner'],
    Office: ['Office Manager', 'Admin', 'Operations', 'Customer Service', 'Marketing Director'],
    Production: ['Production Manager', 'Sales Inspector', 'Quality Control', 'Insurance Specialist']
};

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}
