
export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  phone: string;
  email: string;
}

export const teamMembers: TeamMember[] = [
    { slug: 'chris-muse', name: 'Chris Muse', role: 'Owner', phone: '256-648-1224', email: 'chrismuse@RiverCityRoofingSolutions.com' },
    { slug: 'michael-muse', name: 'Michael Muse', role: 'Owner', phone: '256-221-4290', email: 'michaelmuse@RiverCityRoofingSolutions.com' },
    { slug: 'sara-hill', name: 'Sara Hill', role: 'Office Manager', phone: '256-810-3594', email: 'sara@RiverCityRoofingSolutions.com' },
    { slug: 'destin', name: 'Destin', role: 'Admin', phone: '256-905-7738', email: 'destin@RiverCityRoofingSolutions.com' },
    { slug: 'tia', name: 'Tia', role: 'Admin', phone: '256-394-8396', email: 'tia@RiverCityRoofingSolutions.com' },
    { slug: 'john', name: 'John', role: 'Production', phone: '256-654-0875', email: 'john@RiverCityRoofingSolutions.com' },
    { slug: 'bart', name: 'Bart', role: 'Production', phone: '256-654-0747', email: 'bart@RiverCityRoofingSolutions.com' },
    { slug: 'tae', name: 'Tae', role: 'Production', phone: '256-200-3467', email: 'tae@RiverCityRoofingSolutions.com' },
    { slug: 'hunter', name: 'Hunter', role: 'Sales Inspector', phone: '256-221-0548', email: 'hunter@RiverCityRoofingSolutions.com' },
    { slug: 'rick', name: 'Rick', role: 'Sales Inspector', phone: '256-701-7376', email: 'rick@RiverCityRoofingSolutions.com' },
    { slug: 'rudy', name: 'Rudy', role: 'Sales Inspector', phone: '256-654-3631', email: 'rudy@RiverCityRoofingSolutions.com' },
    { slug: 'aaron', name: 'Aaron', role: 'Sales Inspector', phone: '256-656-7856', email: 'aaron@RiverCityRoofingSolutions.com' },
    { slug: 'brendon', name: 'Brendon', role: 'Sales Inspector', phone: '256-616-6174', email: 'brendon@RiverCityRoofingSolutions.com' },
    { slug: 'greg', name: 'Greg', role: 'Sales Inspector', phone: '256-221-1809', email: 'greg@RiverCityRoofingSolutions.com' }
];

export const teamRoles: string[] = ['Owner', 'Office Manager', 'Admin', 'Production', 'Sales Inspector'];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}
