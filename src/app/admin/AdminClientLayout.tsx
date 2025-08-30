
'use client';

import type { ReactNode } from 'react';
import { EditModeProvider } from '@/hooks/use-edit-mode';
import AdminHeader from './AdminHeader';

export default function AdminClientLayout({ children }: { children: ReactNode }) {
    return (
        <EditModeProvider>
            <AdminHeader />
            <main>{children}</main>
        </EditModeProvider>
    );
}
