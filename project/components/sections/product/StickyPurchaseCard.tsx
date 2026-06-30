'use client';

import * as React from 'react';
import { formatPrice } from '@/utils/format';
import { QuantitySelector } from './QuantitySelector';
import { AddToCartButton } from './AddToCartButton';
import { BuyNowButton } from './BuyNowButton';
import { StockBadge } from './StockBadge';
import { Sparkles } from 'lucide-react';
import type { Product } from '@/constants';

interface StickyPurchaseCardProps {
  product: Product;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
  className?: string;
}

export function StickyPurchaseCard({
  product,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
  className,
}: StickyPurchaseCardProps) {
  const isOutOfStock = product.stock === 0;

  return (
    <div
      className={`sticky top-24 hidden lg:block rounded-2xl border border-border bg-card p-6 shadow-soft-md space-y-6 ${className}`}
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">Price</span>
          <StockBadge stock={product.stock} />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">
            {formatPrice(product.price, product.currency)}
          </span>
          <span className="text-xs text-muted-foreground">INR</span>
        </div>
      </div>

      <hr className="border-border" />

      {/* Quantity Selection */}
      <QuantitySelector
        quantity={quantity}
        maxStock={product.stock}
        onChange={onQuantityChange}
        className="w-full justify-between"
      />

      {/* Cart & Purchase Actions */}
      <div className="space-y-3 pt-2">
        <AddToCartButton onClick={onAddToCart} disabled={isOutOfStock} />
        <BuyNowButton onClick={onBuyNow} disabled={isOutOfStock} />
      </div>

      {/* Custom request notice */}
      <div className="flex items-start gap-2.5 rounded-xl bg-primary/5 p-3.5 text-xs text-muted-foreground leading-relaxed">
        <Sparkles className="h-4 w-4 shrink-0 text-primary mt-0.5" />
        <span>
          <strong>Custom Requests:</strong> Want a different color or size? Check out or DM us on Instagram to request custom stitching details!
        </span>
      </div>
    </div>
  );
}
