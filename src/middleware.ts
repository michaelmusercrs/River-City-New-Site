
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  const { pathname } = request.nextUrl

  const isPublicPath = pathname === '/admin/login';

  // If trying to access a protected admin route without a session
  if (!session && !isPublicPath) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // If logged in, redirect away from the login page to the admin dashboard
  if (session && isPublicPath) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  // Match all admin routes except for API routes and static assets
  matcher: ['/admin/:path*'],
}
