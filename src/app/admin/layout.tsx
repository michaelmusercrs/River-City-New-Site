
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { headers } from 'next/headers';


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

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const headersList = headers();
  // Get the pathname from the x-invoke-path header, which is set by Next.js
  const pathname = headersList.get('x-invoke-path') || '';
  
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div>
      <AdminHeader />
      <main>{children}</main>
    </div>
  )
}
