import { PackageCheck } from 'lucide-react';
import { requireAuth } from '@/lib/auth/guards';

const statuses = [
  'Pending',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out For Delivery',
  'Delivered',
  'Cancelled',
];

export const metadata = {
  title: 'My Orders',
};

export default async function OrdersPage() {
  await requireAuth();

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Orders</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Order history will appear here once checkout is connected to MongoDB.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft-sm">
          <PackageCheck className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">No orders yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tracking supports: {statuses.join(', ')}.
          </p>
        </div>
      </div>
    </section>
  );
}
