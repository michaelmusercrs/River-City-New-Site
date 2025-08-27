
'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { EditModeProvider, useEditMode } from '@/hooks/use-edit-mode';
import { Edit } from 'lucide-react';
import { cn } from '@/lib/utils';

function AdminHeader() {
    const { isEditMode, setIsEditMode } = useEditMode();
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
                <div className="flex items-center gap-4">
                    <Button 
                        variant={isEditMode ? "default" : "outline"}
                        onClick={() => setIsEditMode(!isEditMode)}
                        className={cn("gap-2", isEditMode && "ring-2 ring-offset-2 ring-primary ring-offset-background")}
                    >
                        <Edit className="h-4 w-4"/>
                        {isEditMode ? 'Disable Edit Mode' : 'Enable Edit Mode'}
                    </Button>
                    <form action={handleLogout}>
                        <Button type="submit" variant="outline">Logout</Button>
                    </form>
                </div>
            </div>
        </header>
    )
}

function AdminLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  // If there's no session, we assume it's the login page being rendered.
  // The middleware handles redirecting away from login if a session exists.
  if (isLoginPage) {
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


export default function AdminLayout({ children }: { children: ReactNode }) {
    // Note: The session check is now primarily handled by middleware.
    // The provider wraps everything, but the header is conditional.
    return (
        <EditModeProvider>
            <AdminLayoutContent>{children}</AdminLayoutContent>
        </EditModeProvider>
    )
}
