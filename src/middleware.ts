import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from "../src/lib/i18n/config";

// Tạo i18n middleware
const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: true,
});

// Routes cần authentication
const protectedRoutes = ['/dashboard', '/profile', '/courses'];
const guestRoutes = ['/auth/login', '/auth/register'];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  // Bỏ qua các file static
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('/favicon.ico') ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp)$/)
  ) {
    return NextResponse.next();
  }

  // Handle root path
  if (pathname === '/') {
    return intlMiddleware(request);
  }

  // Lấy locale từ pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // Extract path without locale
  let pathWithoutLocale = pathname;
  if (pathnameHasLocale) {
    const localeMatch = pathname.match(/^\/([^/]+)(\/.*)?$/);
    if (localeMatch) {
      pathWithoutLocale = localeMatch[2] || '/';
    }
  }

  // Check protected routes
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathWithoutLocale.startsWith(route)
  );
  const isGuestRoute = guestRoutes.some((route) =>
    pathWithoutLocale.startsWith(route)
  );

  // Redirect logic
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/auth/login', request.url);
    if (pathnameHasLocale) {
      const locale = pathname.split('/')[1];
      loginUrl.pathname = `/${locale}/auth/login`;
    }
    return NextResponse.redirect(loginUrl);
  }

  if (isGuestRoute && token) {
    const dashboardUrl = new URL('/dashboard', request.url);
    if (pathnameHasLocale) {
      const locale = pathname.split('/')[1];
      dashboardUrl.pathname = `/${locale}/dashboard`;
    }
    return NextResponse.redirect(dashboardUrl);
  }

  // Apply i18n middleware
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - … if they start with `/api`, `/_next` or `/_vercel`
    // - … the ones containing a dot (e.g. `favicon.ico`)
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // Match root path
    '/'
  ],
};