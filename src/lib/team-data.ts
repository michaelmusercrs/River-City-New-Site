
export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  altEmail: string;
}

export const teamMembers: TeamMember[] = [
    { slug: 'chris-muse', name: 'Chris Muse', role: 'Owner', phone: '256-648-1224', email: 'chrismuse@RiverCityRoofingSolutions.com', altEmail: 'chrismuse@rcrsal.com' },
    { slug: 'michael-muse', name: 'Michael Muse', role: 'Owner', phone: '256-221-4290', email: 'michaelmuse@RiverCityRoofingSolutions.com', altEmail: 'michaelmuse@rcrsal.com' },
    { slug: 'sara-hill', name: 'Sara Hill', role: 'Office Manager', phone: '256-810-3594', email: 'sara@RiverCityRoofingSolutions.com', altEmail: 'sara@rcrsal.com' },
    { slug: 'destin', name: 'Destin', role: 'Admin', phone: '256-905-7738', email: 'destin@RiverCityRoofingSolutions.com', altEmail: 'destin@rcrsal.com' },
    { slug: 'tia', name: 'Tia', role: 'Admin', phone: '256-394-8396', email: 'tia@RiverCityRoofingSolutions.com', altEmail: 'tia@rcrsal.com' },
    { slug: 'john', name: 'John', role: 'Production', phone: '256-654-0875', email: 'john@RiverCityRoofingSolutions.com', altEmail: 'john@rcrsal.com' },
    { slug: 'bart', name: 'Bart', role: 'Production', phone: '256-654-0747', email: 'bart@RiverCityRoofingSolutions.com', altEmail: 'bart@rcrsal.com' },
    { slug: 'tae', name: 'Tae', role: 'Production', phone: '256-200-3467', email: 'tae@RiverCityRoofingSolutions.com', altEmail: 'tae@rcrsal.com' },
    { slug: 'hunter', name: 'Hunter', role: 'Sales Inspector', phone: '256-221-0548', email: 'hunter@RiverCityRoofingSolutions.com', altEmail: 'hunter@rcrsal.com' },
    { slug: 'rick', name: 'Rick', role: 'Sales Inspector', phone: '256-701-7376', email: 'rick@RiverCityRoofingSolutions.com', altEmail: 'rick@rcrsal.com' },
    { slug: 'rudy', name: 'Rudy', role: 'Sales Inspector', phone: '256-555-0102', email: 'adam@RiverCityRoofingSolutions.com', altEmail: 'adam@rcrsal.com' },
    { slug: 'aaron', name: 'Aaron', role: 'Sales Inspector', phone: '256-656-7856', email: 'aaron@RiverCityRoofingSolutions.com', altEmail: 'aaron@rcrsal.com' },
    { slug: 'aaron-b', name: 'Aaron B', role: 'Sales Inspector', phone: '256-555-0101', email: 'aaron.b@RiverCityRoofingSolutions.com', altEmail: 'aaron.b@rcrsal.com' },
    { slug: 'brendon', name: 'Brendon', role: 'Sales Inspector', phone: '256-616-6174', email: 'brendon@RiverCityRoofingSolutions.com', altEmail: 'brendon@rcrsal.com' },
    { slug: 'greg', name: 'Greg', role: 'Sales Inspector', phone: '256-221-1809', email: 'greg@RiverCityRoofingSolutions.com', altEmail: 'greg@rcrsal.com' },
    { slug: 'travis', name: 'Travis', role: 'Sales Inspector', phone: '256-555-0103', email: 'travis@RiverCityRoofingSolutions.com', altEmail: 'travis@rcrsal.com' }
];

export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector'];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}
