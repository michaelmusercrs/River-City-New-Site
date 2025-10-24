
"use client";

import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { SheetTitle } from "../ui/sheet";
import { getGoatFeatureState } from "@/app/admin/goat/actions";

const baseNavLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Meet The Team" },
  // Goat link will be added dynamically
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const NavLink = ({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} passHref>
      <Button
        variant="ghost"
        className={`text-lg md:text-base ${isActive ? 'text-primary' : 'text-foreground'}`}
        onClick={onClick}
      >
        {label}
      </Button>
    </Link>
  );
};

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [navLinks, setNavLinks] = useState(baseNavLinks);

  useEffect(() => {
    async function fetchFeatureStates() {
      const goatState = await getGoatFeatureState();
      
      let newNavLinks = [...baseNavLinks];
      const goatLink = { href: "/goat", label: "Goat" };
      const teamLinkIndex = newNavLinks.findIndex(link => link.href === "/team");

      if (goatState.isEnabled) {
        // Insert "Goat" link after "Meet The Team"
        if (teamLinkIndex !== -1) {
          newNavLinks.splice(teamLinkIndex + 1, 0, goatLink);
        } else {
           newNavLinks.push(goatLink); // fallback
        }
      }
      setNavLinks(newNavLinks);
    }
    fetchFeatureStates();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-24 items-center justify-between px-4">
        <Logo />
        <nav className="hidden md:flex items-center space-x-2">
          {navLinks.map(link => <NavLink key={link.href} {...link} />)}
        </nav>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
              <div className="mt-8 flex justify-center">
                  <Logo />
              </div>
              <div className="flex flex-col items-center space-y-6 pt-16">
                {navLinks.map(link => (
                  <NavLink key={link.href} {...link} onClick={() => setSheetOpen(false)} />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
