
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';

async function AdminHeader() {
    const handleLogout = async () => {
        'use server';
        await logout();
    }

    return (
        <header className="bg-muted border-b">
            <div className="container mx-auto flex justify-between items-center p-4">
                <Link href="/admin">
                    <h1 className="font-headline text-2xl font-bold">Admin Panel</h1>
                </Link>
                <form action={handleLogout}>
                    <Button type="submit" variant="outline">Logout</Button>
                </form>
            </div>
        </header>
    )
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const session = cookies().get('session')?.value;

  // If there's no session, we assume it's the login page being rendered.
  // The middleware handles redirecting away from login if a session exists.
  if (!session) {
    return <>{children}</>;
  }

  // If a session exists, render the full admin layout with the header.
  return (
    <div>
      <AdminHeader />
      <main>{children}</main>
    </div>
  )
}
