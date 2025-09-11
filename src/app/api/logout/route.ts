
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const res = NextResponse.redirect(new URL('/admin/login', req.url));
  
  // Expire the cookie to log the user out
  res.cookies.set({
    name: 'session',
    value: '',
    maxAge: 0,
    path: '/',
  });

  return res;
}

// Allow GET requests for logout as well, e.g., for simple links
export async function GET(req: NextRequest) {
  return POST(req);
}
