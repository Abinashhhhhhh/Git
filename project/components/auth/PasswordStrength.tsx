'use client';

import { getPasswordStrength } from '@/lib/auth/password';

export function PasswordStrength({ password }: { password: string }) {
  const strength = getPasswordStrength(password);
  const width = `${(strength.score / 5) * 100}%`;
  const color =
    strength.score <= 2
      ? 'bg-destructive'
      : strength.score === 3
        ? 'bg-amber-500'
        : strength.score === 4
          ? 'bg-sky-500'
          : 'bg-emerald-500';

  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width }} />
      </div>
      <div className="flex items-start justify-between gap-3 text-xs">
        <span className="font-semibold text-foreground">{strength.label}</span>
        {strength.messages.length > 0 ? (
          <span className="text-right text-muted-foreground">{strength.messages.join(', ')}</span>
        ) : (
          <span className="text-emerald-600">Password meets all requirements.</span>
        )}
      </div>
    </div>
  );
}
