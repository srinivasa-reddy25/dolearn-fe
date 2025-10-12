import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes: string[] = [
  '/requirements',
  '/roadmap',
  '/dashboard',
];

const authRoutes: string[] = [
  '/signin',
  '/'
];

export function middleware(request: NextRequest): NextResponse {
  console.log('Middleware called');
  const { pathname } = request.nextUrl;

  const isProtected = protectedRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  );

  const isAuthRoute = authRoutes.includes(pathname);

  const isLoggedIn = request.cookies.get('auth')?.value;

  // Redirect unauthenticated users from protected routes to signin
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL('/signin', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users from auth routes to dashboard
  if (isAuthRoute && isLoggedIn) {
    const dashboardUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/requirements/:path*',
    '/roadmap/:path*',
    '/signin',
  ],
};

