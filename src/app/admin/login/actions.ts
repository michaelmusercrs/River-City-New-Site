
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// The login logic has been moved to /api/login/route.ts to handle cookie setting correctly.
// The logout logic has been moved to /api/logout/route.ts.
// This file can be removed if no other server actions are needed for this page.

export async function logout() {
  // This function is no longer responsible for cookie mutation.
  // It simply redirects to the API route that handles the logout process.
  redirect('/api/logout');
}
