import { ShoppingBag } from 'lucide-react';
import { requireAuth } from '@/lib/auth/guards';

export const metadata = {
  title: 'Cart',
};

export default async function CartPage() {
  await requireAuth();

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 text-center shadow-soft-sm">
        <ShoppingBag className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 font-serif text-3xl font-bold text-foreground">Cart</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The current cart experience is available from the shopping bag drawer.
        </p>
      </div>
    </section>
  );
}
