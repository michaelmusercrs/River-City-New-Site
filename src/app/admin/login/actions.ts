
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const username = formData.get('username');
  const password = formData.get('password');

  // WARNING: This is a temporary and insecure login mechanism.
  // In a production environment, you should use a secure authentication provider
  // like Firebase Authentication and store user sessions properly.
  if (username === 'admin' && password === 'Mouse!3325') {
    const cookieStore = cookies();
    await cookieStore.set('session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // One week
      path: '/',
    });
    redirect('/admin');
  }

  // Return a failure message if credentials do not match
  return { success: false, message: 'Invalid username or password.' };
}

export async function logout() {
  const cookieStore = cookies();
  await cookieStore.delete('session');
  redirect('/admin/login');
}
