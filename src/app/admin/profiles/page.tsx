
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { teamMembers as getAllTeamMembers, teamCategories } from '@/lib/team-data';
import Link from 'next/link';
import { Pencil } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import fs from 'fs';
import path from 'path';
import { Badge } from '@/components/ui/badge';

// Force the page to be dynamically rendered
export const revalidate = 0;

function getProfileImage(slug: string): string | null {
  const extensions = ['png', 'jpg', 'jpeg', 'webp'];
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  for (const ext of extensions) {
    const imagePath = path.join(uploadDir, `${slug}.${ext}`);
    if (fs.existsSync(imagePath)) {
      return `/uploads/${slug}.${ext}`;
    }
  }
  return null;
}

export default async function ManageProfilesPage() {
  const allMembers = await getAllTeamMembers();

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Manage Team Profiles
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Edit information for your team members. Order is determined within each category.
        </p>
      </section>

      {teamCategories.map(category => {
          const membersInCategory = allMembers
            .filter(m => m.category === category)
            .sort((a,b) => a.displayOrder - b.displayOrder);
            
          if (membersInCategory.length === 0) return null;

          return (
            <div key={category} className="mb-12">
              <h2 className="font-headline text-2xl font-bold mb-4 border-b pb-2">{category}</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-muted">
                        <tr>
                          <th className="p-4 font-semibold w-20 text-center">Order</th>
                          <th className="p-4 font-semibold">Name</th>
                          <th className="p-4 font-semibold">Position</th>
                          <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {membersInCategory.map((member) => {
                          const profileImage = member.profileImage || getProfileImage(member.slug);
                          return (
                            <tr key={member.slug} className="border-b last:border-0">
                              <td className="p-4 text-center text-muted-foreground font-bold">{member.displayOrder}</td>
                              <td className="p-4">
                                <div className="flex items-center gap-4">
                                  <Avatar>
                                    {profileImage && <AvatarImage src={`${profileImage}?t=${new Date().getTime()}`} alt={member.name} className="object-cover" />}
                                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                  </Avatar>
                                  <span>{member.name}</span>
                                </div>
                              </td>
                              <td className="p-4 text-muted-foreground">{member.position}</td>
                              <td className="p-4 text-right">
                                <Button asChild variant="outline" size="sm">
                                  <Link href={`/admin/profiles/edit/${member.slug}`}>
                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                  </Link>
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
      })}
    </div>
  );
}
