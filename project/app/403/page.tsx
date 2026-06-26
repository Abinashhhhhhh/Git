import Link from 'next/link';
import { LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Forbidden',
};

export default function ForbiddenPage() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-soft-md">
        <LockKeyhole className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 font-serif text-3xl font-bold text-foreground">Access denied</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You do not have permission to view this page.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </section>
  );
}
