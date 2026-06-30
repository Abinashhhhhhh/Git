import { requireRole } from '@/lib/auth/guards';
import { getAllOrders } from '@/services/orderService';
import { AdminOrdersList } from '@/components/admin/AdminOrdersList';

export const metadata = {
  title: 'Admin Orders',
};

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  await requireRole('admin');

  const orders = await getAllOrders();

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-6 shadow-soft-sm space-y-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">View Orders</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage order tracking status updates and view transaction history.
          </p>
        </div>
        <AdminOrdersList initialOrders={orders} />
      </div>
    </section>
  );
}

