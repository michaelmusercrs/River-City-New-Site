
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  // Regex to match all paths under /admin/ except /admin/login itself
  const isAdminSubPath = /^\/admin\/(?!login($|\/)).*$/;

  // If there's no session and the user tries to access a protected admin page,
  // redirect them to the login page.
  if (!session && isAdminSubPath.test(pathname)) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // If there is a session and the user tries to access the login page,
  // redirect them to the admin dashboard.
  if (session && pathname === '/admin/login') {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  // Allow the request to proceed otherwise
  return NextResponse.next()
}

export const config = {
  // Match all admin routes, including the root /admin page.
  matcher: ['/admin/:path*'],
}
