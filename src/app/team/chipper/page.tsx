
import { ArrowLeft, PawPrint } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AiImage from '@/components/AiImage';
import { Card, CardContent } from '@/components/ui/card';

export default function ChipperPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
        <Link href="/team">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Team
        </Link>
      </Button>
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <Card className="bg-card">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary">
                <AiImage
                  data-ai-hint="happy goldendoodle dog"
                  alt="Chipper the Goldendoodle"
                  width={192}
                  height={192}
                  className="object-cover"
                />
              </div>
              <h1 className="font-headline text-4xl font-bold">Chipper</h1>
              <p className="text-primary font-semibold text-xl mt-1">Office Mascot</p>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-headline text-3xl font-bold mb-4 flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-primary" />
            About Chipper
          </h2>
          <div className="prose prose-lg dark:prose-invert text-muted-foreground space-y-4">
            <p>
              Meet Chipper, the official mascot and heart of River City Roofing Solutions! This lovable Goldendoodle brings joy, smiles, and a little bit of fluff to the office every day.
            </p>
            <p>
              As our Chief Morale Officer, Chipper excels at greeting visitors, supervising lunch breaks, and ensuring everyone gets a daily dose of cuteness. He takes his job very seriously, especially the part that involves naps in sunny spots and quality control testing of any dropped crumbs.
            </p>
            <p>
              Owned by our wonderful Office Manager, Sara Hill, Chipper is more than just a pet—he's a cherished member of the River City Roofing family.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
