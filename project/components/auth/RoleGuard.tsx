import { requireRole } from '@/lib/auth/guards';
import type { UserRole } from '@/models/User';

export async function RoleGuard({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  await requireRole(role);
  return <>{children}</>;
}
