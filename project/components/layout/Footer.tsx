import Link from 'next/link';
import { Instagram, Heart } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Logo } from '@/components/common/Logo';
import { NAV_LINKS, siteConfig } from '@/constants';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/40">
      <Container className="flex flex-col gap-10 py-12 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <Logo showTagline />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
            Explore
          </h3>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
            Follow
          </h3>
          <div className="flex items-center gap-3">
            <Link
              href={siteConfig.social.instagram}
              aria-label="Instagram"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            <Link
              href={siteConfig.social.etsy}
              aria-label="Etsy"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Heart className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="py-4 text-center text-xs text-muted-foreground">
          © {year} {siteConfig.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
