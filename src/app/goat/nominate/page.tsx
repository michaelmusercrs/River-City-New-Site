
'use client';

import { NominateGoatForm } from '../NominateGoatForm';

export default function NominateGoatPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Nominate the Goat of the Week
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    Recognize a player who has shown outstanding performance, sportsmanship, or heart.
                </p>
            </section>
            <NominateGoatForm />
        </div>
    );
}
