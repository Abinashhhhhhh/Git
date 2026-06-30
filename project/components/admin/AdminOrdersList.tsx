'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { ChevronDown, ChevronUp } from 'lucide-react';

type OrderWithUser = {
  id: string;
  user_id: string | null;
  status: string;
  total: number;
  currency: string;
  created_at: string;
  updated_at: string;
  shippingName?: string;
  shippingPhone?: string;
  shippingEmail?: string;
  shippingAddress?: string;
  notes?: string;
  user?: { name: string; email: string } | null;
  items: {
    product: {
      id: string;
      name: string;
      imageUrl: string;
      imageAlt: string;
      slug: string;
    } | null;
    quantity: number;
    unitPrice: number;
  }[];
};

export function AdminOrdersList({ initialOrders }: { initialOrders: OrderWithUser[] }) {
  const [orders, setOrders] = React.useState(initialOrders);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const statuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'packed', label: 'Packed' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'out_for_delivery', label: 'Out For Delivery' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  async function handleStatusChange(orderId: string, newStatus: string) {
    setUpdatingId(orderId);
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update status');
      }

      toast.success('Order status updated successfully');
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (error: any) {
      toast.error(error.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  }

  function toggleExpand(orderId: string) {
    setExpandedId((prev) => (prev === orderId ? null : orderId));
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm text-muted-foreground">
        <thead>
          <tr className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-foreground">
            <th className="w-10 px-6 py-4"></th>
            <th className="px-6 py-4">Order ID</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Total</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {orders.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-10 text-center font-medium text-muted-foreground">
                No orders found.
              </td>
            </tr>
          ) : (
            orders.map((order) => {
              const isExpanded = expandedId === order.id;
              return (
                <React.Fragment key={order.id}>
                  {/* Primary Row */}
                  <tr
                    onClick={() => toggleExpand(order.id)}
                    className="hover:bg-muted/30 transition-colors cursor-pointer select-none"
                  >
                    <td className="px-6 py-4">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </td>
                    <td className="px-6 py-4 font-mono font-medium text-foreground">
                      #{order.id.slice(-6).toUpperCase()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">
                        {order.shippingName || order.user?.name || 'Guest'}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {order.shippingEmail || order.user?.email || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {new Date(order.created_at).toLocaleDateString(undefined, {
                        dateStyle: 'medium',
                      })}
                    </td>
                    <td className="px-6 py-4 font-semibold text-foreground">
                      ₹{order.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        disabled={updatingId === order.id}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                      >
                        {statuses.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>

                  {/* Expanded Detail Panel */}
                  {isExpanded && (
                    <tr className="bg-muted/10">
                      <td colSpan={6} className="px-6 py-6 border-b border-border bg-card/40">
                        <div className="grid gap-8 md:grid-cols-2">
                          {/* Shipping Details */}
                          <div className="space-y-4">
                            <h4 className="font-serif text-base font-bold text-foreground border-b border-border pb-2">
                              Customer & Shipping Details
                            </h4>
                            <div className="text-sm space-y-2 text-muted-foreground">
                              <p>
                                <span className="font-semibold text-foreground">Recipient Name:</span>{' '}
                                {order.shippingName || 'N/A'}
                              </p>
                              <p>
                                <span className="font-semibold text-foreground">Phone Number:</span>{' '}
                                {order.shippingPhone || 'N/A'}
                              </p>
                              <p>
                                <span className="font-semibold text-foreground">Email:</span>{' '}
                                {order.shippingEmail || 'N/A'}
                              </p>
                              <p>
                                <span className="font-semibold text-foreground">Address:</span>{' '}
                                {order.shippingAddress || 'N/A'}
                              </p>
                              {order.notes && (
                                <p className="mt-3 bg-secondary/30 rounded-lg p-3 italic">
                                  <span className="font-semibold text-foreground not-italic block mb-1">
                                    Order Notes:
                                  </span>
                                  "{order.notes}"
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Ordered Products */}
                          <div className="space-y-4">
                            <h4 className="font-serif text-base font-bold text-foreground border-b border-border pb-2">
                              Items Ordered
                            </h4>
                            <div className="divide-y divide-border/60">
                              {order.items.map((item, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                                >
                                  {item.product?.imageUrl && (
                                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                                      <img
                                        src={item.product.imageUrl}
                                        alt={item.product.imageAlt || item.product.name}
                                        className="h-full w-full object-cover"
                                      />
                                    </div>
                                  )}
                                  <div className="flex-1">
                                    <div className="font-semibold text-foreground text-sm">
                                      {item.product?.name || 'Unknown Product'}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      Qty: {item.quantity} × ₹{item.unitPrice.toLocaleString()}
                                    </div>
                                  </div>
                                  <div className="font-semibold text-foreground text-sm">
                                    ₹{(item.quantity * item.unitPrice).toLocaleString()}
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="flex justify-between items-center border-t border-border pt-4 text-foreground font-bold">
                              <span>Total Order Price:</span>
                              <span>₹{order.total.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
