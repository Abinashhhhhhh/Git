import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose/jwt/verify';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session';

const protectedRoutes = ['/cart', '/checkout', '/orders', '/profile'];
const adminRoutes = ['/admin'];

function getSecret() {
  return new TextEncoder().encode(
    process.env.AUTH_SECRET ?? 'development-only-change-this-auth-secret-before-production'
  );
}

async function readSession(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload.user as { role?: string } | undefined;
  } catch {
    return null;
  }
}

function matches(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const needsAuth = matches(pathname, protectedRoutes);
  const needsAdmin = matches(pathname, adminRoutes);

  if (!needsAuth && !needsAdmin) return NextResponse.next();

  const sessionUser = await readSession(request);

  if (!sessionUser) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (needsAdmin && sessionUser.role !== 'admin') {
    return NextResponse.redirect(new URL('/403', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/cart/:path*', '/checkout/:path*', '/orders/:path*', '/profile/:path*', '/admin/:path*'],
};
