import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SECURITY_HEADERS } from '@/lib/security';

// Routes that don't require authentication
const publicRoutes = ['/', '/login', '/onboarding'];

// Routes that require authentication
const protectedRoutes = [
  '/scenarios', '/courses', '/drill', '/leaderboard',
  '/progress', '/achievements', '/certificates', '/notifications',
  '/search', '/profile', '/legal-library', '/legal-advisor',
  '/consequence-tree', '/squad'
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  // For protected routes, we need to check auth
  const authCookie = request.cookies.get('zdf-auth-verified');

  if (isProtectedRoute && !authCookie) {
    // Redirect to home page (login modal will show)
    const url = new URL('/', request.url);
    return NextResponse.redirect(url);
  }

  // Apply security headers to all responses
  const response = NextResponse.next();

  // Apply security headers
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // HSTS header for production
  if (process.env.NODE_ENV === 'production') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    );
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};