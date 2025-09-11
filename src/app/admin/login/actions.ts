
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// The login logic has been moved to /api/login/route.ts to handle cookie setting correctly.
// This file is now only for the logout action.

export async function logout() {
  const cookieStore = cookies();
  await cookieStore.delete('session');
  redirect('/admin/login');
}
