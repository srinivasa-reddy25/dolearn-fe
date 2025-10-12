import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes: string[] = [
  '/',
  '/requirements',
  '/roadmap',
];

const authRoutes: string[] = [
  '/signin',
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

  // Redirect authenticated users from signin to home
  if (isAuthRoute && isLoggedIn) {
    const homeUrl = new URL('/', request.url);
    return NextResponse.redirect(homeUrl);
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

