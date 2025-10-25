
import { Suspense } from 'react';
import ContactClient from './ContactClient';
import { Loader2 } from 'lucide-react';

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    }>
      <ContactClient />
    </Suspense>
  );
}
