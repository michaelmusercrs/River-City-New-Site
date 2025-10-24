
'use server';

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const username = form.get('username');
  const password = form.get('password');

  // TODO: replace with real auth; this is only for demo/dev
  if (username === 'admin' && password === 'Mouse!3325') {
    const res = NextResponse.redirect(new URL('/admin', req.url)); // go to your admin area
    res.cookies.set({
      name: 'session',
      value: 'true',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });
    return res;
  }

  // On failure, you could redirect back with a querystring or return JSON
  return NextResponse.redirect(new URL('/admin/login?error=Invalid+credentials', req.url));
}
