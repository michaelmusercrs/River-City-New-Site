
'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { usePathname } from 'next/navigation';
import { useEditMode } from '@/hooks/use-edit-mode';
import { Edit } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminHeader() {
    const pathname = usePathname();
    const { isEditMode, setIsEditMode } = useEditMode();
    const isLoginPage = pathname === '/admin/login';
    
    if (isLoginPage) {
        return null;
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
                    <form action={logout}>
                        <Button type="submit" variant="outline">Logout</Button>
                    </form>
                </div>
            </div>
        </header>
    )
}
