

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { teamMembers } from '@/lib/team-data';
import Link from 'next/link';
import { Pencil } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

function getProfileImage(slug: string): string | null {
  const extensions = ['png', 'jpg', 'jpeg', 'webp'];
  for (const ext of extensions) {
    const imagePath = path.join(process.cwd(), 'public', 'uploads', `${slug}.${ext}`);
    if (fs.existsSync(imagePath)) {
      return `/uploads/${slug}.${ext}`;
    }
  }
  return null;
}

export default function ManageProfilesPage() {
  const cookieStore = cookies();
  const session = cookieStore.get('session');

  if (!session || session.value !== 'true') {
    redirect('/admin/login');
  }
  
  const sortedMembers = [...teamMembers].sort((a,b) => a.displayOrder - b.displayOrder);

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Manage Team Profiles
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Edit information for your team members. You can change the display order by editing each profile.
        </p>
      </section>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted">
                <tr>
                  <th className="p-4 font-semibold">Order</th>
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Position</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedMembers.map((member) => {
                  const profileImage = getProfileImage(member.slug);
                  return (
                    <tr key={member.slug} className="border-b last:border-0">
                      <td className="p-4 text-center text-muted-foreground font-bold">{member.displayOrder}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            {profileImage && <Image src={profileImage} alt={member.name} width={40} height={40} className="object-cover rounded-full" />}
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <span>{member.name}</span>
                        </div>
                      </td>
                      <td className="p-4"><Badge variant="outline">{member.category}</Badge></td>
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
  );
}
