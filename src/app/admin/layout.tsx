
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './login/actions';
import { Edit } from 'lucide-react';
import { EditModeProvider, useEditMode } from '@/hooks/use-edit-mode';
import { cn } from '@/lib/utils';
import AdminHeader from './AdminHeader';


export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <EditModeProvider>
            <AdminHeader />
            <main>{children}</main>
        </EditModeProvider>
    );
}
