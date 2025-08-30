
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, ShieldCheck, Users, CheckCircle, ArrowRight, Tv } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { teamMembers } from '@/lib/team-data';
import fs from 'fs';
import path from 'path';

const certifications = [
    { name: "Owens Corning Preferred Contractor", href: "https://www.owenscorning.com/en-us/roofing/contractors/contractor-profile/226982", imageSlot: "cert-owens-corning" },
    { name: "IKO RoofPro Craftsman Premier", href: "https://contractorfinder.iko.com/contractors/river-city-roofing-solutions-35593-decatur-al", imageSlot: "cert-iko" },
    { name: "IKO CodePlus Certified", href: "/iko-codeplus", imageSlot: "cert-iko-codeplus" },
    { name: "Boral Roofing Partner", href: "https://www.westlakebldg.com/boral-roofing", imageSlot: "cert-boral" },
    { name: "Boral Steel Roofing Partner", href: "https://www.westlakebldg.com/boral-roofing", imageSlot: "cert-boral-steel" },
    { name: "Better Business Bureau", href: "https://www.bbb.org/us/al/decatur/profile/roofing-contractors/river-city-roofing-solutions-inc-0513-900240387", imageSlot: "cert-bbb" },
    { name: "Google Guaranteed", href: "https://g.page/r/CWoJVwNCCeSeEAE/review", imageSlot: "cert-google" },
];

function getStaticImage(imageSlot: string): string {
  const extensions = ['png', 'jpg', 'jpeg', 'webp'];
  for (const ext of extensions) {
    const imagePath = path.join(process.cwd(), 'public', 'uploads', `${imageSlot}.${ext}`);
    if (fs.existsSync(imagePath)) {
      return `/uploads/${imageSlot}.${ext}`;
    }
  }
  return `https://placehold.co/150x80.png`;
}


export default function AboutPage() {
  const ownersImage = getStaticImage('about-owners');
  
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          North Alabama's Trusted Roofing Experts
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          River City Roofing Solutions is a licensed and insured company serving Decatur, Huntsville, Madison, and all of North Alabama.
        </p>
      </section>

      {/* Meet the Owners */}
      <section className="mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-bold mb-4">Meet Owners Michael & Chris Muse</h2>
            <p className="text-muted-foreground mb-4">
              With over 40 years of combined experience in the roofing industry, Michael and Chris Muse go the extra mile for your satisfaction. They have inspected thousands of roofs and have navigated the insurance claims process smoothly with all carriers, ensuring you can trust River City Roofing Solutions with your #1 investment.
            </p>
            <h3 className="font-headline text-2xl font-bold mb-4 mt-8">Our Mission & Guarantee</h3>
             <div className="flex items-start gap-4 bg-muted p-6 rounded-lg">
                <ShieldCheck className="h-10 w-10 text-primary mt-1 flex-shrink-0"/>
                <div>
                    <p className="text-lg font-semibold">
                        Our mission at River City Roofing Solutions is to provide the Best Roofing Experience to our customers. We back it with our 5-year Workmanship Warranty!
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                       If you're in need of emergency roofing services, we are here to help 24/7. Call us anytime at 256-274-8530.
                    </p>
                </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src={ownersImage}
              alt="Owners Michael and Chris Muse"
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
          Meet Our Professionals
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
            Our licensed and insured roofers are ready to serve all your roof repair and installation needs. Our trained professional inspectors offer FREE inspections and will walk you through the insurance claims process.
        </p>
        <Button asChild size="lg">
          <Link href="/team">
            View Our Team <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>

       {/* TV Commercial Section */}
      <section className="py-20">
        <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
                As Seen On TV
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
                Watch our commercial to learn more about how we handle storm damage and work with your insurance.
            </p>
        </div>
        <div className="aspect-video max-w-4xl mx-auto bg-muted rounded-lg shadow-xl overflow-hidden">
             {/* Placeholder for YouTube embed */}
             <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                    <Tv className="h-16 w-16 mx-auto text-primary"/>
                    <p className="mt-4 text-muted-foreground">TV Commercial Coming Soon</p>
                </div>
            </div>
        </div>
      </section>

       {/* Certifications Section */}
      <section className="py-20 bg-muted -mx-4 px-4">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">
            Certifications & Partnerships
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center justify-center max-w-6xl mx-auto">
            {certifications.map(cert => {
              const certImage = getStaticImage(cert.imageSlot);
              return (
              <Link key={cert.name} href={cert.href} target={cert.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="group flex flex-col items-center text-center gap-4 transition-transform duration-300 hover:scale-105">
                  <Image
                      src={certImage}
                      alt={cert.name}
                      width={150}
                      height={80}
                      className="object-contain"
                  />
                  <p className="text-sm text-muted-foreground font-semibold group-hover:text-primary">{cert.name}</p>
              </Link>
            )})}
        </div>
      </section>
    </div>
  );
}
