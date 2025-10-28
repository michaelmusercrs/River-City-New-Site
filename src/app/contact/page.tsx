
'use client';

import { Suspense, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getFormEndpoint } from '@/app/admin/forms/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

function ContactForm() {
  const [endpointUrl, setEndpointUrl] = useState<string | null>(null);
  const [loadingEndpoint, setLoadingEndpoint] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    async function fetchEndpoint() {
      const url = await getFormEndpoint();
      setEndpointUrl(url);
      setLoadingEndpoint(false);
    }
    fetchEndpoint();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    if (!endpointUrl) {
      toast({
        variant: 'destructive',
        title: 'Form Error',
        description: 'The contact form is not configured correctly. Please contact an administrator.',
      });
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(event.currentTarget);
    
    // Convert FormData to a format suitable for the Apps Script
    // The redirect will be handled by the Apps Script itself.
    // We are using a hidden iframe to submit the form to avoid a full page reload,
    // and then manually redirecting the user.
    const body = new URLSearchParams(formData as any).toString();

    try {
        const response = await fetch(endpointUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body,
            // 'no-cors' is necessary because Apps Script redirects opaque, but it means we can't read the response
            mode: 'no-cors', 
        });

        // Since we can't read the response with no-cors, we assume success
        // and redirect to the thank you page. The Apps Script handles the email.
        router.push('/contact/thank-you');

    } catch (error) {
      console.error('Contact form submission error:', error);
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'There was a problem sending your message. Please try again later or contact us directly.',
      });
       setIsSubmitting(false);
    }
  };


  return (
    <div className="bg-card p-8 rounded-lg border">
      <h2 className="font-headline text-3xl font-bold mb-6">Request a Free Inspection</h2>
      <form
        id="contact-form"
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" placeholder="John Doe" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number (Optional)</Label>
          <Input id="phone" name="phone" type="tel" placeholder="(555) 555-5555" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" placeholder="e.g., Roof Repair Inspection" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Your Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us a little about your project..."
            className="min-h-[120px]"
            required
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full font-bold"
          disabled={isSubmitting || !endpointUrl || loadingEndpoint}
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </Button>
        {loadingEndpoint && <p className="text-sm text-center text-muted-foreground">Initializing form...</p>}
        {!loadingEndpoint && !endpointUrl && (
            <div className="flex items-center justify-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span>Form is not configured.</span>
            </div>
        )}
      </form>
    </div>
  );
}

function ContactPageClient() {
    return (
        <div className="container mx-auto px-4 py-16">
          <section className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              Have a question or need an inspection? Fill out the form below or contact us directly. We're here to help.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-muted p-8 rounded-lg">
              <h2 className="font-headline text-3xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold text-lg">Our Location</h3>
                    <p className="text-muted-foreground">3325 Central Pkwy SW, Decatur, AL 35603</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold text-lg">Email Us</h3>
                    <a href="mailto:office@rcrsal.com" className="text-muted-foreground hover:text-primary transition-colors">
                      office@rcrsal.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold text-lg">Call Us</h3>
                    <a href="tel:256-274-8530" className="text-muted-foreground hover:text-primary transition-colors">
                      (256) 274-8530
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
    );
}

export default function ContactPage() {
    return (
        <Suspense>
            <ContactPageClient/>
        </Suspense>
    )
}
