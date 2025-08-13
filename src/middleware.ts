
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value

  // Redirect to login if trying to access a protected admin route without a session
  if (!session && request.nextUrl.pathname.startsWith('/admin')) {
    // Allow access to the login page itself
    if (request.nextUrl.pathname.startsWith('/admin/login')) {
      return NextResponse.next()
    }
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // If logged in, redirect away from the login page to the admin dashboard
  if (session && request.nextUrl.pathname.startsWith('/admin/login')) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
