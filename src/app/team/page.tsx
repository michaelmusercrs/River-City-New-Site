
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { teamMembers as allMembers, teamCategories } from '@/lib/team-data-client';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TeamMember } from '@/lib/team-data-client';
import Image from 'next/image';

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    // In a client component, we can directly use the imported data.
    // The data is available as soon as the component mounts.
    const sortedMembers = [...allMembers].sort((a, b) => {
      const categoryA = teamCategories.indexOf(a.category);
      const categoryB = teamCategories.indexOf(b.category);
      if (categoryA !== categoryB) {
        return categoryA - categoryB;
      }
      return a.displayOrder - b.displayOrder;
    });
    setMembers(sortedMembers);
  }, []);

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

      {teamCategories.map((category) => {
        const membersInCategory = members
            .filter((member) => member.category === category)
            .sort((a, b) => a.displayOrder - b.displayOrder);
            
        if (membersInCategory.length === 0) return null;
        
        return (
          <section key={category} className="mb-16">
            <h2 className="font-headline text-3xl font-bold mb-8 text-center md:text-left border-b pb-4">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {membersInCategory.map((member) => {
                  let imageSrc = member.profileImage;
                  if (member.slug === 'chris-muse') {
                      imageSrc = '/uploads/chris-muse.jpeg';
                  } else if (member.slug === 'brendon') {
                      imageSrc = '/uploads/brendon.jpg';
                  }

                  return (
                    <Link key={member.slug} href={`/team/${member.slug}`} className="group">
                      <Card className="text-center bg-card transform transition-all duration-300 hover:scale-105 hover:border-primary/50 flex flex-col h-full">
                        <CardContent className="pt-6 flex flex-col items-center flex-grow">
                          <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/50">
                             {imageSrc ? (
                                <AvatarImage src={imageSrc} alt={member.name} className="object-cover w-full h-full" />
                              ) : (
                                <AvatarImage src="https://placehold.co/128x128.png" alt={member.name} className="object-cover" />
                              )}
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <h3 className="font-headline text-2xl font-bold group-hover:text-primary transition-colors">{member.name}</h3>
                          <p className="text-primary font-semibold mb-2">{member.position}</p>
                          {member.tagline && <p className="text-sm text-muted-foreground px-4 mb-2 flex-grow">{member.tagline}</p>}
                          {member.category === 'Regional Partner' && member.region && (
                             <Badge variant="secondary" className="mt-auto flex items-center gap-2">
                                <Globe className="h-3 w-3" />
                                {member.region} - {member.launchDate}
                            </Badge>
                          )}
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
