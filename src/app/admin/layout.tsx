
import { cookies } from 'next/headers';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { redirect } from 'next/navigation';

async function AdminHeader() {
    const handleLogout = async () => {
        'use server';
        await logout();
        redirect('/admin/login');
    }

    return (
        <header className="bg-muted border-b">
            <div className="container mx-auto flex justify-between items-center p-4">
                <h1 className="font-headline text-2xl font-bold">Admin Panel</h1>
                <form action={handleLogout}>
                    <Button type="submit" variant="outline">Logout</Button>
                </form>
            </div>
        </header>
    )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const session = cookieStore.get('session');
  
  const isLoggedIn = session?.value === 'true';

  // The middleware now handles redirects for non-logged-in users.
  // We show the header if logged in, otherwise, it's the login page which doesn't need the header.
  if (isLoggedIn) {
      return (
        <div>
          <AdminHeader />
          {children}
        </div>
      )
  }

  return <>{children}</>;
}
