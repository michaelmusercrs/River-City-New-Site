
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import RequestInspectionButton from "../RequestInspectionButton";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);


export default function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/RiverCityRoofingSolutions" },
    { name: "Twitter", icon: Twitter, href: "https://x.com/roofing_river" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/rivercityroofingsolutions/?hl=en" },
    { name: "TikTok", icon: TikTokIcon, href: "https://www.tiktok.com/@river.city.roofin" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-4 text-muted-foreground text-sm max-w-xs">
              North Alabama’s trusted contractor with over 40 combined years of experience.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Quick Links</h3>
            <div className="flex flex-col space-y-2 items-center md:items-start">
                 <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link>
                 <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link>
                 <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link>
                 <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-muted-foreground">3325 Central Pkwy SW, Decatur, AL 35603</p>
            <p className="mt-2 text-muted-foreground">
              <a href="tel:256-274-8530" className="hover:text-primary transition-colors">
                (256) 274-8530
              </a>
            </p>
            <p className="mt-2 text-muted-foreground">Hours: Open 24/7</p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-2">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} passHref target="_blank" rel="noopener noreferrer">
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
          <div className="mt-2 space-x-4">
            <Button asChild variant="link" className="text-xs text-muted-foreground/60 hover:text-muted-foreground">
              <Link href="/privacy-policy">Privacy Policy</Link>
            </Button>
          </div>
        </div>
      </div>
      <RequestInspectionButton />
    </footer>
  );
}
