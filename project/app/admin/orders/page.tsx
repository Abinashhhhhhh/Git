import { requireRole } from '@/lib/auth/guards';

export const metadata = {
  title: 'Admin Orders',
};

export default async function AdminOrdersPage() {
  await requireRole('admin');

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-6 shadow-soft-sm">
        <h1 className="font-serif text-3xl font-bold text-foreground">View Orders</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Order list and status updates will use the tracking statuses in the next order module.
        </p>
      </div>
    </section>
  );
}
