
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Phone, Mail, MapPin, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"
import { getFormEndpoint } from "@/app/admin/forms/actions"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().optional(),
  subject: z.string().min(5, {
    message: "Subject must be at least 5 characters.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})

export default function ContactPage() {
  const { toast } = useToast()
  const [endpointUrl, setEndpointUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Fetch the endpoint URL from the server action when the component mounts.
    async function fetchEndpoint() {
        const url = await getFormEndpoint();
        setEndpointUrl(url);
    }
    fetchEndpoint();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!endpointUrl) {
      toast({
        variant: "destructive",
        title: "Configuration Error",
        description: "The contact form has not been configured by the site administrator. Please add the endpoint URL in the admin panel under Form Settings.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Use a temporary redirect for the fetch call to avoid CORS issues with Google Apps Script
      const proxyUrl = 'https://cors-anywhere.herokuapp.com/';

      const response = await fetch(endpointUrl, {
        method: 'POST',
        // 'no-cors' prevents reading the response, but the request still goes through.
        // Google Apps Script doesn't handle CORS preflight (OPTIONS) requests well,
        // so this approach is often necessary.
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      // Since 'no-cors' mode results in an opaque response, we can't check response.ok.
      // We optimistically assume success if the fetch doesn't throw an error.
      toast({
        title: "Inspection Request Sent!",
        description: "Thank you for reaching out. We will get back to you shortly.",
      });
      form.reset();

    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was a problem sending your message. Please try again later or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Get In Touch
        </h1>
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
                <a href="mailto:office@rcrsal.com" className="text-muted-foreground hover:text-primary transition-colors">office@rcrsal.com</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold text-lg">Call Us</h3>
                <a href="tel:256-274-8530" className="text-muted-foreground hover:text-primary transition-colors">(256) 274-8530</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card p-8 rounded-lg border">
          <h2 className="font-headline text-3xl font-bold mb-6">Request a Free Inspection</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number (Optional)</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="(555) 555-5555" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Roof Repair Inspection" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us a little about your project..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="lg" className="w-full font-bold" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  )
}
