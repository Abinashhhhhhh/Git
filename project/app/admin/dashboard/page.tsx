import Link from 'next/link';
import { AdminDashboardCards } from '@/components/admin/AdminDashboardCards';
import { requireRole } from '@/lib/auth/guards';

export const metadata = {
  title: 'Admin Dashboard',
};

export default async function AdminDashboardPage() {
  await requireRole('admin');

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Analytics and management modules are ready to connect to MongoDB collections.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-semibold text-primary">
            <Link href="/admin/products">Products</Link>
            <Link href="/admin/orders">Orders</Link>
            <Link href="/admin/users">Users</Link>
          </div>
        </div>
        <AdminDashboardCards />
      </div>
    </section>
  );
}
