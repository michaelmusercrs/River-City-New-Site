import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle } from 'lucide-react';

const teamMembers = [
  {
    name: 'David Chen',
    role: 'Founder & CEO',
    avatar: 'DC',
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'male portrait',
    bio: 'With over 20 years in the roofing industry, David founded River City with a commitment to quality and integrity.',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Operations Manager',
    avatar: 'MR',
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'female portrait',
    bio: 'Maria ensures every project runs smoothly, from initial consultation to final inspection, guaranteeing client satisfaction.',
  },
  {
    name: 'Brian Wilson',
    role: 'Lead Project Foreman',
    avatar: 'BW',
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'male portrait professional',
    bio: 'Brian leads our crews on-site, bringing expert craftsmanship and a keen eye for detail to every job.',
  },
];

const values = [
  'Uncompromising Quality',
  'Honest & Transparent Pricing',
  'Customer-Centric Service',
  'Safety First, Always',
  'Community Focused',
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Building Trust, One Roof at a Time
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          We are a team of dedicated professionals passionate about protecting your home and family with superior roofing solutions.
        </p>
      </section>

      {/* Our Story & Values */}
      <section className="mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Founded in 2010, River City Roofing Solutions started with a simple mission: to provide our community with roofing services that are both high-quality and affordable. We saw a need for a contractor that homeowners could truly trust. Over the years, we've grown into a leading roofing provider in the area, but our core values of honesty, craftsmanship, and customer satisfaction have remained the same.
            </p>
            <h3 className="font-headline text-2xl font-bold mb-4 mt-8">Our Core Values</h3>
            <ul className="space-y-3">
              {values.map(value => (
                <li key={value} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">{value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src="https://placehold.co/600x700.png"
              alt="Team discussing blueprints"
              data-ai-hint="team discussion"
              width={600}
              height={700}
              className="rounded-lg shadow-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center bg-card transform transition-all duration-300 hover:scale-105 hover:border-primary/50">
              <CardContent className="pt-6">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/50">
                  <AvatarImage src={member.image} alt={member.name} data-ai-hint={member.data_ai_hint} />
                  <AvatarFallback>{member.avatar}</AvatarFallback>
                </Avatar>
                <h3 className="font-headline text-2xl font-bold">{member.name}</h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
