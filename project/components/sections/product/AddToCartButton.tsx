'use client';

import * as React from 'react';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

interface AddToCartButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function AddToCartButton({ onClick, disabled = false, className }: AddToCartButtonProps) {
  const [loading, setLoading] = React.useState(false);

  const handleAddToCart = () => {
    if (disabled || loading) return;
    setLoading(true);
    // Simulate API delay / loading animation
    setTimeout(() => {
      onClick();
      setLoading(false);
    }, 800);
  };

  return (
    <Button
      onClick={handleAddToCart}
      disabled={disabled || loading}
      size="lg"
      className={cn(
        'w-full gap-2 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-98 shadow-soft-sm',
        disabled ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'hover:scale-[1.01] hover:shadow-soft-md',
        className,
      )}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Adding to Cart...
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </>
      )}
    </Button>
  );
}
