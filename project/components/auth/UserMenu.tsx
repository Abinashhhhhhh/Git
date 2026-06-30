'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { LogOut, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SessionUser } from '@/lib/auth/session';

export function UserMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = React.useState<SessionUser | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    let active = true;

    fetch('/api/auth/me', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : { user: null }))
      .then((data) => {
        if (active) setUser(data.user);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/login');
    router.refresh();
  }

  if (!loaded) {
    return <div className="hidden h-9 w-24 rounded-full bg-secondary md:block" />;
  }

  if (!user) {
    return (
      <div className="hidden items-center gap-2 md:flex">
        <Button asChild variant="ghost">
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild>
          <Link href="/register">Register</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-2 md:flex">
      <Button asChild variant="ghost" className="gap-2">
        <Link href={user.role === 'admin' ? '/admin/dashboard' : '/profile'}>
          <UserRound className="h-4 w-4" />
          {user.name}
        </Link>
      </Button>
      <Button type="button" variant="outline" size="icon" onClick={handleLogout} aria-label="Logout">
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}
