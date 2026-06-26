import { requireAuth } from '@/lib/auth/guards';

export async function ProtectedRoute({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return <>{children}</>;
}
