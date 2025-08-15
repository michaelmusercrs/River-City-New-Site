
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  const isLoginPage = pathname.startsWith('/admin/login');

  // If there's no session and the user is not trying to access the login page,
  // redirect them to the login page.
  if (!session && !isLoginPage) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // If there is a session and the user tries to access the login page,
  // redirect them to the admin dashboard.
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  // Allow the request to proceed if:
  // - There is a session and the path is not /admin/login
  // - There is no session and the path is /admin/login
  return NextResponse.next()
}

export const config = {
  // Match all admin routes except for API routes and static assets.
  matcher: ['/admin/:path*'],
}
