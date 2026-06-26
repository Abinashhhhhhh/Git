import { WalletCards } from 'lucide-react';
import { requireAuth } from '@/lib/auth/guards';

export const metadata = {
  title: 'Checkout',
};

export default async function CheckoutPage() {
  await requireAuth();

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 text-center shadow-soft-sm">
        <WalletCards className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 font-serif text-3xl font-bold text-foreground">Checkout</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Checkout persistence, address book, and order creation are the next backend slice.
        </p>
      </div>
    </section>
  );
}
