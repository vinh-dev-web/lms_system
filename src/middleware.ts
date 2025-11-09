import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

 
const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/courses',
]

const guestRoutes = [
  '/auth/login'
]

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  
  if (protectedRoutes.some(route => pathname.startsWith(route)) && !token) {
    const response = NextResponse.redirect(new URL('/auth/login', request.url))
    return response
  }
 

  if (guestRoutes.some(route => pathname.startsWith(route)) && token) {
    const response = NextResponse.redirect(new URL('/dashboard', request.url))
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}