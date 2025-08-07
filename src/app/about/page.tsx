import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle, ArrowRight } from 'lucide-react';
import AiImage from '@/components/AiImage';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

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
            <AiImage
              data-ai-hint="team discussion"
              alt="Team discussing blueprints"
              width={600}
              height={700}
              className="rounded-lg shadow-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
       <section className="text-center bg-muted -mx-4 px-4 py-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
            Our team is the backbone of our company. Get to know the experienced professionals dedicated to delivering excellence on every project.
        </p>
        <Button asChild size="lg">
          <Link href="/team">
            View Our Team <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
