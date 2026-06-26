'use client';

import * as React from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/providers/CartProvider';
import { cn } from '@/utils/cn';

interface WishlistButtonProps {
  productId: string;
  className?: string;
}

export function WishlistButton({ productId, className }: WishlistButtonProps) {
  const { toggleWishlist, isInWishlist } = useCart();
  const active = isInWishlist(productId);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => toggleWishlist(productId)}
      className={cn(
        'h-10 w-10 rounded-full border border-border shadow-sm transition-all duration-300 active:scale-90',
        active ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100 hover:text-rose-600' : 'bg-background hover:bg-secondary text-muted-foreground hover:text-foreground',
        className,
      )}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart className={cn('h-5 w-5 transition-transform duration-300', active ? 'fill-rose-500 scale-110' : 'scale-100')} />
    </Button>
  );
}
