import { PackageCheck, ShoppingBag } from 'lucide-react';
import { requireAuth } from '@/lib/auth/guards';
import { getOrdersByUser } from '@/services/orderService';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'My Orders',
};

export const dynamic = 'force-dynamic';

export default async function OrdersPage() {
  const session = await requireAuth();
  const orders = await getOrdersByUser(session.user.id);

  function getStatusBadgeClass(status: string) {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-purple-100 text-purple-800';
      case 'packed':
        return 'bg-teal-100 text-teal-800';
      case 'shipped':
        return 'bg-indigo-100 text-indigo-800';
      case 'out_for_delivery':
        return 'bg-orange-100 text-orange-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  function formatStatus(status: string) {
    return status.replace(/_/g, ' ');
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">My Orders</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Track the progress and history of your crochet creations.
            </p>
          </div>
          <Button asChild variant="outline" className="sm:self-start">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center shadow-soft-sm">
            <PackageCheck className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">No orders yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Once you place an order, it will appear here for you to track.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-foreground">
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 font-mono font-medium text-foreground">
                        #{order.id.slice(-6).toUpperCase()}
                      </td>
                      <td className="px-6 py-4">
                        {new Date(order.created_at).toLocaleDateString(undefined, {
                          dateStyle: 'medium',
                        })}
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        ₹{order.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${getStatusBadgeClass(order.status)}`}>
                          {formatStatus(order.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

