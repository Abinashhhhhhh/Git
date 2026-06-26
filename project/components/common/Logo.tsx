import Link from 'next/link';
import { cn } from '@/utils/cn';
import { siteConfig } from '@/constants';

export interface LogoProps {
  className?: string;
  href?: string;
  showTagline?: boolean;
}

export function Logo({ className, href = '/', showTagline = false }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={siteConfig.name}
      className={cn('inline-flex flex-col leading-none', className)}
    >
      <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
        {siteConfig.name}
      </span>
      {showTagline && (
        <span className="mt-1 text-xs font-normal text-muted-foreground">
          {siteConfig.tagline}
        </span>
      )}
    </Link>
  );
}
