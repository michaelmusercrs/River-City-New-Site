
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getFormEndpoint } from '@/app/admin/forms/actions';
import { useToast } from '@/hooks/use-toast';

function ContactForm() {
  const { toast } = useToast();
  const [endpointUrl, setEndpointUrl] = useState<string | null>(null);
  const [loadingEndpoint, setLoadingEndpoint] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function fetchEndpoint() {
      const url = await getFormEndpoint();
      setEndpointUrl(url);
      setLoadingEndpoint(false);
    }
    fetchEndpoint();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    if (!endpointUrl) {
      toast({
        variant: 'destructive',
        title: 'Form Error',
        description: 'The form submission endpoint is not configured.',
      });
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
            // The Apps Script expects a plain text payload from a fetch call.
            'Content-Type': 'text/plain;charset=utf-8',
        },
        // The body needs to be a JSON string.
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.result === 'success') {
        toast({
          title: 'Submission Received!',
          description: 'Thank you for reaching out. We will be in touch shortly.',
        });
        (event.target as HTMLFormElement).reset();
      } else {
        throw new Error(result.message || 'An unknown error occurred.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Submission Error',
        description:
          error instanceof Error
            ? `Failed to submit form. Please ensure the Apps Script is deployed correctly. Error: ${error.message}`
            : 'There was a problem submitting your form. Please try again or contact us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card p-8 rounded-lg border">
      <h2 className="font-headline text-3xl font-bold mb-6">Request a Free Inspection</h2>
      <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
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
          <p className="text-sm text-center text-destructive">Form is not configured. Please contact an administrator.</p>
        )}
      </form>
    </div>
  );
}

export default function ContactPage() {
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
