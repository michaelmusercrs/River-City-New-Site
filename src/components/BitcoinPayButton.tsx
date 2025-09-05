
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

const BitcoinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn('h-6 w-6', className)}
  >
    <path d="M12 22.5c-5.799 0-10.5-4.701-10.5-10.5S6.201 1.5 12 1.5s10.5 4.701 10.5 10.5-4.701 10.5-10.5 10.5z" />
    <path d="M9 16.5h2.25c.621 0 1.125-.504 1.125-1.125V14.25c0-.621-.504-1.125-1.125-1.125H9m4.5 3.375V12m0-3.375v1.875m0-1.875a1.125 1.125 0 10-2.25 0v7.875a1.125 1.125 0 102.25 0v-1.125" />
    <path d="M8.25 7.5V12" />
    <path d="M15.75 7.5V12" />
  </svg>
);

export default function BitcoinPayButton() {
  return (
    <Link
      href="https://mempool.space"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed left-4 top-1/2 -translate-y-1/2 z-50 flex items-center gap-3 p-3 bg-primary text-primary-foreground rounded-full shadow-lg transition-all duration-300 ease-in-out hover:bg-primary/90 hover:rounded-lg overflow-hidden"
    >
      <BitcoinIcon className="h-8 w-8 flex-shrink-0" />
      <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-bold">
        Pay with Bitcoin
      </span>
    </Link>
  );
}
