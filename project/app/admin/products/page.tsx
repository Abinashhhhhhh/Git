import { requireRole } from '@/lib/auth/guards';

export const metadata = {
  title: 'Admin Products',
};

export default async function AdminProductsPage() {
  await requireRole('admin');

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-6 shadow-soft-sm">
        <h1 className="font-serif text-3xl font-bold text-foreground">Manage Products</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Product creation, editing, and deletion will be implemented after auth confirmation.
        </p>
      </div>
    </section>
  );
}
