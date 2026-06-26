'use client';

import * as React from 'react';
import { CreditCard, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/utils/cn';

interface BuyNowButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function BuyNowButton({ onClick, disabled = false, className }: BuyNowButtonProps) {
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();

  const handleBuyNow = () => {
    if (disabled || loading) return;
    setLoading(true);
    setTimeout(() => {
      onClick();
      setLoading(false);
      toast({
        title: 'Checkout initiated!',
        description: 'Redirecting to secure payment gate...',
      });
    }, 1000);
  };

  return (
    <Button
      onClick={handleBuyNow}
      disabled={disabled || loading}
      size="lg"
      variant="secondary"
      className={cn(
        'w-full gap-2 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-98 border border-primary/20 bg-primary/10 hover:bg-primary/20 text-primary dark:text-primary-foreground',
        disabled ? 'bg-muted text-muted-foreground border-transparent cursor-not-allowed' : 'hover:scale-[1.01]',
        className,
      )}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Processing Order...
        </>
      ) : (
        <>
          <CreditCard className="h-4 w-4" />
          Buy Now
        </>
      )}
    </Button>
  );
}
