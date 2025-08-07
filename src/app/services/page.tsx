import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Wrench, Home, Layers, ShieldCheck, Wind } from 'lucide-react';
import AiImage from '@/components/AiImage';

const services = [
  {
    title: 'Residential Roof Replacement',
    icon: Home,
    image: 'https://placehold.co/600x400.png',
    data_ai_hint: 'new house roof',
    description: 'A new roof is one of the most important investments for your home. We use only the highest quality materials from trusted manufacturers, ensuring your new roof is durable, beautiful, and built to last. Our expert team will guide you through material selection, from classic asphalt shingles to modern metal roofing, to find the perfect fit for your home\'s style and budget.',
  },
  {
    title: 'Commercial Roofing',
    icon: Layers,
    image: 'https://placehold.co/600x400.png',
    data_ai_hint: 'commercial building roof',
    description: 'We provide comprehensive roofing solutions for commercial properties, including flat and low-slope roofs. Our expertise covers TPO, EPDM, and modified bitumen systems. We understand the unique demands of commercial roofing, focusing on long-term performance, energy efficiency, and minimal disruption to your business operations.',
  },
  {
    title: 'Storm & Hail Damage Repair',
    icon: Wrench,
    image: 'https://placehold.co/600x400.png',
    data_ai_hint: 'storm damaged roof',
    description: 'After a storm hits, quick and reliable repair is crucial. Our rapid-response team specializes in identifying and repairing storm, wind, and hail damage. We provide thorough inspections, document damage for insurance claims, and perform expert repairs to restore the integrity of your roof and protect your property from further harm.',
  },
  {
    title: 'Gutter Installation & Maintenance',
    icon: ShieldCheck,
    image: 'https://placehold.co/600x400.png',
    data_ai_hint: 'house rain gutter',
    description: 'A functional gutter system is essential for protecting your roof, siding, and foundation. We install seamless gutter systems tailored to your home for maximum efficiency and curb appeal. We also offer cleaning and maintenance services to ensure your gutters remain free-flowing and effective year-round.',
  },
  {
    title: 'Chimney Services',
    icon: Wind,
    image: 'https://placehold.co/600x400.png',
    data_ai_hint: 'chimney cap replacement',
    description: 'Protect your chimney from water, debris, and animals with our professional chimney cap installation and replacement services. A proper cap prevents costly flue damage and improves your home\'s safety.',
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Our Expert Roofing Services
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          From minor repairs to full replacements, we offer a complete range of services to meet your roofing needs with precision and care.
        </p>
      </section>

      <section className="space-y-20">
        {services.map((service, index) => (
          <div key={service.title} className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`order-1 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'} relative w-full h-64 md:h-auto md:aspect-video`}>
              <AiImage
                data-ai-hint={service.data_ai_hint}
                alt={service.title}
                width={600}
                height={400}
                className="rounded-lg shadow-xl object-cover w-full h-full"
              />
            </div>
            <div className={`order-2 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
              <service.icon className="h-10 w-10 text-primary mb-4" />
              <h2 className="font-headline text-3xl font-bold mb-4">{service.title}</h2>
              <p className="text-muted-foreground text-lg mb-6">
                {service.description}
              </p>
              <Button asChild>
                <Link href="/contact">Request a Quote</Link>
              </Button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
