
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Construction } from 'lucide-react';
import Link from 'next/link';

export default function ManageGoatPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Goat of the Week Management
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Manage nominations, activate voting, and view results.
        </p>
      </section>

      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
            <div className="mx-auto w-fit bg-muted p-4 rounded-full mb-4">
                <Construction className="h-12 w-12 text-primary" />
            </div>
            <CardTitle>Under Construction</CardTitle>
            <CardDescription>
                This feature is currently under development. The backend is being set up to handle nominations and voting.
            </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            <Button asChild variant="outline">
                <Link href="/admin">
                    Back to Dashboard
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
