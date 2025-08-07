import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("relative w-20 h-20 rounded-full overflow-hidden", className)}>
        <Image
            src="/logo.png"
            alt="River City Roofing Solutions Logo"
            fill
            sizes="80px"
            priority
            className="object-cover"
        />
    </Link>
  );
}
