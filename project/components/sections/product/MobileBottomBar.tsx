'use client';

import * as React from 'react';
import { formatPrice } from '@/utils/format';
import { AddToCartButton } from './AddToCartButton';
import { BuyNowButton } from './BuyNowButton';
import type { Product } from '@/constants';

interface MobileBottomBarProps {
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
  className?: string;
}

export function MobileBottomBar({ product, onAddToCart, onBuyNow, className }: MobileBottomBarProps) {
  const isOutOfStock = product.stock === 0;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 p-4 shadow-lg backdrop-blur-md transition-transform duration-300 translate-y-0 lg:hidden ${className}`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-4">
        {/* Price column */}
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Price
          </span>
          <span className="text-xl font-bold text-foreground">
            {formatPrice(product.price, product.currency)}
          </span>
        </div>

        {/* Buttons row */}
        <div className="flex flex-1 gap-2">
          <AddToCartButton
            onClick={onAddToCart}
            disabled={isOutOfStock}
            className="h-11 py-2 text-xs font-bold rounded-xl"
          />
          <BuyNowButton
            onClick={onBuyNow}
            disabled={isOutOfStock}
            className="h-11 py-2 text-xs font-bold rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
