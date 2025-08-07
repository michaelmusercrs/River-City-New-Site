import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("relative w-48 h-[81px]", className)}>
        <Image
            src="/logo.png"
            alt="River City Roofing Solutions Logo"
            fill
            sizes="192px"
            priority
            className="object-contain"
        />
    </Link>
  );
}
