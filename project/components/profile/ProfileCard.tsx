import { Mail, ShieldCheck, UserRound } from 'lucide-react';
import type { SessionUser } from '@/lib/auth/session';

export function ProfileCard({ user }: { user: SessionUser }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft-md">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRound className="h-10 w-10" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-3xl font-bold text-foreground">{user.name}</h1>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {user.email}
            </span>
            <span className="flex items-center gap-2 capitalize">
              <ShieldCheck className="h-4 w-4" />
              {user.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
