
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

async function AdminHeader() {
    const handleLogout = async () => {
        'use server';
        await logout();
        redirect('/admin/login');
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

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const isLoggedIn = cookieStore.has('session');

  // The middleware handles redirects, but we can conditionally render the layout
  // to avoid showing the header on the login page itself.
  if (isLoggedIn) {
      return (
        <div>
          <AdminHeader />
          <main>{children}</main>
        </div>
      )
  }

  // For the login page
  return <>{children}</>;
}
