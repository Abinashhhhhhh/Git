import Link from 'next/link';
import { Logo } from '@/components/common/Logo';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="bg-secondary/30 px-4 py-12 md:py-20">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        <Link href="/" className="mx-auto">
          <Logo />
        </Link>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft-md md:p-8">
          <div className="mb-6 text-center">
            <h1 className="font-serif text-3xl font-bold text-foreground">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
          </div>
          {children}
          {footer ? <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div> : null}
        </div>
      </div>
    </section>
  );
}
