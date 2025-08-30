
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, ShieldCheck, Zap, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const class3Benefits = [
  "Withstands hail up to 1.5 inches in diameter.",
  "Offers robust protection against moderate storm conditions.",
  "May qualify for homeowner's insurance discounts (check with your provider).",
  "An excellent upgrade for enhanced durability over standard shingles."
];

const class4Benefits = [
  "Withstands hail up to 2 inches in diameter, the size of a billiard ball.",
  "Provides the highest level of protection available for residential shingles.",
  "Often qualifies for significant homeowner's insurance premium discounts.",
  "Ideal for areas prone to severe hail and extreme weather events."
];


export default function IkoCodePlusPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="text-center mb-16">
         <div className="flex justify-center mb-6">
            <Image 
                src="https://placehold.co/200x100.png" 
                alt="IKO CodePlus Logo" 
                width={200}
                height={100}
                data-ai-hint="iko logo"
                className="object-contain"
            />
         </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          IKO CodePlus Performance Program
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          As an IKO CodePlus Certified contractor, we offer an enhanced roofing system designed for superior protection against wind, rain, and hail, backed by an extended warranty for your peace of mind.
        </p>
      </section>

      {/* Hail Rating Tabs Section */}
      <section className="max-w-4xl mx-auto">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-8">
            Understanding Hail Impact Ratings
        </h2>
        <Tabs defaultValue="class4" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="class3">Class 3 (Good)</TabsTrigger>
                <TabsTrigger value="class4">Class 4 (Best)</TabsTrigger>
            </TabsList>
            <TabsContent value="class3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <ShieldCheck className="h-8 w-8 text-primary" />
                            <span>Class 3 Impact Resistance</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            Class 3 rated shingles, like the IKO Dynasty®, are engineered to resist damage from moderately sized hail and wind-driven debris. This provides a significant upgrade in protection compared to non-impact-rated shingles.
                        </p>
                        <ul className="space-y-2">
                            {class3Benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                         <div className="relative w-full h-64 mt-6 rounded-lg overflow-hidden">
                           <Image 
                                src="https://placehold.co/800x400.png"
                                alt="Class 3 Hail Impact Demonstration"
                                data-ai-hint="hail on roof"
                                fill
                                className="object-cover"
                           />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="class4">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <Award className="h-8 w-8 text-primary" />
                            <span>Class 4 Impact Resistance</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            Class 4 rated shingles, including the IKO Nordic, represent the highest standard in residential roofing technology. They are specially manufactured with a rubberized polymer-modified asphalt to withstand severe impacts and provide maximum defense for your home.
                        </p>
                         <ul className="space-y-2">
                            {class4Benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                         <div className="relative w-full h-64 mt-6 rounded-lg overflow-hidden">
                           <Image 
                                src="https://placehold.co/800x400.png"
                                alt="Class 4 Hail Impact Demonstration"
                                data-ai-hint="severe storm hail"
                                fill
                                className="object-cover"
                           />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </section>

       {/* CTA Section */}
      <section className="text-center mt-16 bg-muted -mx-4 px-4 py-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
          Ready to Upgrade Your Roof's Defense?
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
            Ask us about the IKO CodePlus program and impact-resistant shingles during your free inspection. We'll help you choose the right level of protection for your home and budget.
        </p>
        <Button asChild size="lg">
          <Link href="/contact">
            Request a Free Inspection
          </Link>
        </Button>
      </section>

    </div>
  );
}
