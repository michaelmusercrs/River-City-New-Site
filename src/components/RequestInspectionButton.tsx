
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function RequestInspectionButton() {
    const pathname = usePathname();

    // Don't show the button on the contact page itself
    if (pathname === '/contact') {
        return null;
    }

    return (
        <Link href="/contact" className="fixed bottom-6 right-6 z-40">
             <Button
                size="lg"
                className={cn(
                    "rounded-full shadow-lg flex items-center gap-2 transition-all duration-300 ease-in-out group hover:rounded-xl",
                    "h-14 w-14 hover:w-60"
                )}
             >
                <Mail className="h-6 w-6 flex-shrink-0" />
                <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap overflow-hidden">
                    Request an Inspection
                </span>
            </Button>
        </Link>
    );
}
