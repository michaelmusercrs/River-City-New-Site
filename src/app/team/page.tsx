import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import AiImage from '@/components/AiImage';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const teamMembers = [
    { name: 'Chris Muse', role: 'Owner' },
    { name: 'Michael Muse', role: 'Owner' },
    { name: 'Sara', role: 'Admin' },
    { name: 'Destin', role: 'Admin' },
    { name: 'Tia', role: 'Admin' },
    { name: 'John', role: 'Production' },
    { name: 'Bart', role: 'Production' },
    { name: 'Tae', role: 'Production' },
    { name: 'Hunter', role: 'Sales Inspector' },
    { name: 'Rick', role: 'Sales Inspector' },
    { name: 'Rudy', role: 'Sales Inspector' },
    { name: 'Aaron', role: 'Sales Inspector' },
    { name: 'Brendon', role: 'Sales Inspector' },
    { name: 'Greg', role: 'Sales Inspector' }
];

export default function TeamPage() {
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

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center bg-card transform transition-all duration-300 hover:scale-105 hover:border-primary/50 flex flex-col">
              <CardContent className="pt-6 flex flex-col items-center flex-grow">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/50">
                   <AiImage data-ai-hint="professional portrait" alt={member.name} width={128} height={128} className="object-cover" />
                   <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="font-headline text-2xl font-bold">{member.name}</h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <div className="flex-grow" />
                <Button asChild className="mt-4 w-full">
                  <Link href="/contact">Contact</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
