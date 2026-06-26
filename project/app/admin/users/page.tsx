import { requireRole } from '@/lib/auth/guards';

export const metadata = {
  title: 'Admin Users',
};

export default async function AdminUsersPage() {
  await requireRole('admin');

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-6 shadow-soft-sm">
        <h1 className="font-serif text-3xl font-bold text-foreground">Manage Users</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Block, unblock, and user management actions will be implemented after auth confirmation.
        </p>
      </div>
    </section>
  );
}
