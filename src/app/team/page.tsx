
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AiImage from '@/components/AiImage';
import { teamMembers, teamRoles } from '@/lib/team-data';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';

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

export default function TeamPage() {
  // Pre-fetch all profile images at once
  const memberImages = new Map(
    teamMembers.map(member => [member.slug, getProfileImage(member.slug)])
  );

  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Meet Our Dedicated Team
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          The driving force behind our commitment to quality and service.
        </p>
      </section>

      {teamRoles.map((role) => {
        const membersInRole = teamMembers.filter((member) => member.role === role);
        if (membersInRole.length === 0) return null;
        
        return (
          <section key={role} className="mb-16">
            <h2 className="font-headline text-3xl font-bold mb-8 text-center md:text-left border-b pb-4">{role}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {membersInRole.map((member) => {
                  const profileImage = memberImages.get(member.slug);
                  return (
                    <Link key={member.slug} href={`/team/${member.slug}`} className="group">
                      <Card className="text-center bg-card transform transition-all duration-300 hover:scale-105 hover:border-primary/50 flex flex-col h-full">
                        <CardContent className="pt-6 flex flex-col items-center flex-grow">
                          <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/50">
                             {profileImage ? (
                                <Image src={profileImage} alt={member.name} width={128} height={128} className="object-cover" />
                              ) : (
                                <AiImage data-ai-hint={member.slug === 'sara-hill' ? "professional portrait woman smiling" : "professional portrait"} alt={member.name} width={128} height={128} className="object-cover" />
                              )}
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <h3 className="font-headline text-2xl font-bold group-hover:text-primary transition-colors">{member.name}</h3>
                          <p className="text-primary font-semibold mb-2">{member.role}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  )
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
