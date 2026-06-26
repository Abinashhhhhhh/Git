'use client';

import * as React from 'react';
import { Mail } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/utils/cn';

export function Newsletter() {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  }

  return (
    <section className="section-padding">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-6 py-16 text-center md:px-12 md:py-20">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
            <Mail className="h-10 w-10 text-accent-foreground/80" />
            <h2 className="font-serif text-2xl font-semibold text-accent-foreground md:text-3xl">
              Join the inner circle
            </h2>
            <p className="text-sm leading-relaxed text-accent-foreground/80 md:text-base">
              Get early access to new collections, restock alerts, and 10% off
              your first order.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            >
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus('idle');
                }}
                aria-label="Email address"
                className={cn(
                  'flex-1 bg-background/90',
                  status === 'error' && 'border-destructive',
                )}
              />
              <Button type="submit" variant="secondary" size="lg">
                Subscribe
              </Button>
            </form>

            {status === 'success' && (
              <p className="text-sm text-accent-foreground/90 animate-fade-in">
                Thanks for subscribing! Check your inbox for a welcome gift.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-destructive-foreground/90">
                Please enter a valid email address.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
