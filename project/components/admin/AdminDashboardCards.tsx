import { Boxes, ShoppingBag, Users, WalletCards } from 'lucide-react';

export function AdminDashboardCards({
  stats,
}: {
  stats: { orders: number; products: number; customers: number; revenue: number };
}) {
  const cards = [
    { label: 'Orders', value: String(stats.orders), icon: ShoppingBag },
    { label: 'Products', value: String(stats.products), icon: Boxes },
    { label: 'Customers', value: String(stats.customers), icon: Users },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: WalletCards },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{card.value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

