import { cookies } from 'next/headers';
import { SignJWT } from 'jose/jwt/sign';
import { jwtVerify } from 'jose/jwt/verify';
import type { UserRole } from '@/models/User';

export const SESSION_COOKIE_NAME = 'crochet_auth_session';

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type AuthSession = {
  user: SessionUser;
};

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret && process.env.NODE_ENV === 'production') {
    throw new Error('AUTH_SECRET is required in production.');
  }

  return new TextEncoder().encode(
    secret ?? 'development-only-change-this-auth-secret-before-production'
  );
}

export async function createSessionToken(user: SessionUser, expiresIn: string) {
  return new SignJWT({ user })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getSecret());
}

export async function verifySessionToken(token: string): Promise<AuthSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    const user = payload.user as SessionUser | undefined;

    if (!user?.id || !user.email || !user.role) return null;
    return { user };
  } catch {
    return null;
  }
}

export async function getCurrentSession() {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  return verifySessionToken(token);
}

export function getSessionMaxAge(rememberMe: boolean) {
  return rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24;
}
