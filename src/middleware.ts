
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  // The login page is a public path that doesn't require a session
  const isLoginPage = pathname === '/admin/login';

  // If the user is on the login page, let them proceed without checks
  if (isLoginPage) {
    // But if they are already logged in, redirect them to the dashboard
    if (session) {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
    return NextResponse.next();
  }

  // For any other /admin/* route, a session is required.
  // If there's no session, redirect to the login page.
  if (!session) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // If a session exists, allow access to the protected route.
  return NextResponse.next()
}

export const config = {
  // Match all admin routes except for API routes and static assets
  matcher: ['/admin/:path*'],
}
