
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-2 text-muted-foreground">
              Modern Roofing, Timeless Quality.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-muted-foreground">3325 Central Pkwy SW, Decatur, AL 35603</p>
            <p className="mt-2 text-muted-foreground">
              <a href="tel:256-274-8530" className="hover:text-primary transition-colors">
                (256) 274-8530
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} passHref>
                  <Button variant="ghost" size="icon" aria-label={social.name}>
                    <social.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} River City Roofing Solutions. All Rights Reserved.</p>
           <div className="mt-2">
             <Button asChild variant="link" className="text-xs text-muted-foreground/60 hover:text-muted-foreground">
                <Link href="/admin/login">not here</Link>
             </Button>
            </div>
        </div>
      </div>
    </footer>
  );
}
