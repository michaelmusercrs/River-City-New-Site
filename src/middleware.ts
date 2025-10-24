
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  const isLoginPage = pathname === '/admin/login';
  const isAdminPath = pathname.startsWith('/admin');

  // If there's no session and the user tries to access any admin page
  // that ISN'T the login page, redirect them to login.
  if (!session && isAdminPath && !isLoginPage) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  // If there IS a session and the user tries to access the login page,
  // redirect them to the admin dashboard.
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  // Allow the request to proceed otherwise
  return NextResponse.next()
}

export const config = {
  // Match all admin routes, including the root /admin page.
  matcher: ['/admin/:path*', '/admin'],
}
