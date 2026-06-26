import { redirect } from 'next/navigation';
import { getCurrentSession } from './session';
import type { UserRole } from '@/models/User';

export async function requireAuth() {
  const session = await getCurrentSession();
  if (!session) redirect('/login');
  return session;
}

export async function requireRole(role: UserRole) {
  const session = await requireAuth();
  if (session.user.role !== role) redirect('/403');
  return session;
}
