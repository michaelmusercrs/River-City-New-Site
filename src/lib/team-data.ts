
export interface TeamMember {
  slug: string;
  name: string;
  category: 'Leadership' | 'Regional Partner' | 'Office' | 'Production';
  position: string;
  phone: string;
  email: string;
  altEmail: string;
  displayOrder: number;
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


export const teamMembers: TeamMember[] = [
  {
    "slug": "chris-muse",
    "name": "Chris Muse",
    "category": "Leadership",
    "position": "Owner",
    "phone": "256-648-1224",
    "email": "chrismuse@RiverCityRoofingSolutions.com",
    "altEmail": "chrismuse@rcrsal.com",
    "displayOrder": 1
  },
  {
    "slug": "michael-muse",
    "name": "Michael Muse",
    "category": "Leadership",
    "position": "Owner",
    "phone": "256-221-4290",
    "email": "michaelmuse@RiverCityRoofingSolutions.com",
    "altEmail": "michaelmuse@rcrsal.com",
    "displayOrder": 2
  },
  {
    "slug": "hunter",
    "name": "Hunter",
    "category": "Regional Partner",
    "position": "Founding Partner",
    "phone": "256-221-0548",
    "email": "hunter@RiverCityRoofingSolutions.com",
    "altEmail": "hunter@rcrsal.com",
    "displayOrder": 3,
    "region": "Birmingham",
    "launchDate": "Q4 2025"
  },
  {
    "slug": "aaron",
    "name": "Aaron",
    "category": "Regional Partner",
    "position": "Founding Partner",
    "phone": "256-656-7856",
    "email": "aaron@RiverCityRoofingSolutions.com",
    "altEmail": "aaron@rcrsal.com",
    "displayOrder": 4,
    "region": "Nashville",
    "launchDate": "2026"
  },
  {
    "slug": "sara-hill",
    "name": "Sara Hill",
    "category": "Office",
    "position": "Office Manager",
    "phone": "256-810-3594",
    "email": "sara@RiverCityRoofingSolutions.com",
    "altEmail": "sara@rcrsal.com",
    "displayOrder": 5
  },
  {
    "slug": "destin",
    "name": "Destin",
    "category": "Office",
    "position": "Admin",
    "phone": "256-905-7738",
    "email": "destin@RiverCityRoofingSolutions.com",
    "altEmail": "destin@rcrsal.com",
    "displayOrder": 6
  },
  {
    "slug": "tia",
    "name": "Tia",
    "category": "Office",
    "position": "Admin",
    "phone": "256-394-8396",
    "email": "tia@RiverCityRoofingSolutions.com",
    "altEmail": "tia@rcrsal.com",
    "displayOrder": 7
  },
  {
    "slug": "john",
    "name": "John",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-654-0875",
    "email": "john@RiverCityRoofingSolutions.com",
    "altEmail": "john@rcrsal.com",
    "displayOrder": 8
  },
  {
    "slug": "bart",
    "name": "Bart",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-654-0747",
    "email": "bart@RiverCityRoofingSolutions.com",
    "altEmail": "bart@rcrsal.com",
    "displayOrder": 9
  },
  {
    "slug": "tae",
    "name": "Tae",
    "category": "Production",
    "position": "Production Manager",
    "phone": "256-200-3467",
    "email": "tae@RiverCityRoofingSolutions.com",
    "altEmail": "tae@rcrsal.com",
    "displayOrder": 10
  },
  {
    "slug": "rick",
    "name": "Rick",
    "category": "Production",
    "position": "Quality Control",
    "phone": "256-701-7376",
    "email": "rick@rcrsal.com",
    "altEmail": "rick@rcrsal.com",
    "displayOrder": 11
  },
  {
    "slug": "rudy",
    "name": "Rudy",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0102",
    "email": "adam@rcrsal.com",
    "altEmail": "adam@rcrsal.com",
    "displayOrder": 12
  },
  {
    "slug": "aaron-b",
    "name": "Aaron B",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0101",
    "email": "aaron.b@RiverCityRoofingSolutions.com",
    "altEmail": "aaron.b@rcrsal.com",
    "displayOrder": 13
  },
  {
    "slug": "brendon",
    "name": "Brendon",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-616-6174",
    "email": "brendon@rcrsal.com",
    "altEmail": "brendon@rcrsal.com",
    "displayOrder": 14
  },
  {
    "slug": "greg",
    "name": "Greg",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-221-1809",
    "email": "greg@RiverCityRoofingSolutions.com",
    "altEmail": "greg@rcrsal.com",
    "displayOrder": 15
  },
  {
    "slug": "travis",
    "name": "Travis",
    "category": "Production",
    "position": "Sales Inspector",
    "phone": "256-555-0103",
    "email": "travis@rcrsal.com",
    "altEmail": "travis@rcrsal.com",
    "displayOrder": 16
  }
];


export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}

// Legacy role mapping for backward compatibility if needed elsewhere
export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector', 'Quality Control', 'Regional Partner'];
