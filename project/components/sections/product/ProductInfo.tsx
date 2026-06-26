import * as React from 'react';
import { formatPrice } from '@/utils/format';
import { StockBadge } from './StockBadge';
import { Calendar, Truck, RefreshCw, Layers, Award } from 'lucide-react';
import type { Product } from '@/constants';

interface ProductInfoProps {
  product: Product;
  className?: string;
}

export function ProductInfo({ product, className }: ProductInfoProps) {
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Specifications list */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-soft-sm">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
          Product Details
        </h4>
        <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
          {/* Category */}
          <div className="text-muted-foreground flex items-center gap-2">
            <span className="text-primary/70">🏷️</span> Category:
          </div>
          <div className="font-medium text-foreground text-right">{product.category}</div>

          {/* Availability */}
          <div className="text-muted-foreground flex items-center gap-2">
            <span className="text-primary/70">📦</span> Availability:
          </div>
          <div className="flex justify-end">
            <StockBadge stock={product.stock} />
          </div>

          {/* Material */}
          <div className="text-muted-foreground flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary/70" /> Material:
          </div>
          <div className="font-medium text-foreground text-right truncate" title={product.material}>
            {product.material}
          </div>

          {/* Handmade */}
          <div className="text-muted-foreground flex items-center gap-2">
            <Award className="h-4 w-4 text-primary/70" /> Handmade:
          </div>
          <div className="font-medium text-foreground text-right">
            {product.handmade ? 'Yes, 100%' : 'No'}
          </div>
        </div>
      </div>

      {/* Info grid cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Estimated Delivery */}
        <div className="rounded-xl border border-border bg-secondary/20 p-4 text-center">
          <Calendar className="mx-auto h-5 w-5 text-primary/70" />
          <span className="mt-2 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Delivery
          </span>
          <span className="mt-1 block text-xs font-medium text-foreground leading-tight">
            {product.estimatedDelivery}
          </span>
        </div>

        {/* Shipping Cost */}
        <div className="rounded-xl border border-border bg-secondary/20 p-4 text-center">
          <Truck className="mx-auto h-5 w-5 text-primary/70" />
          <span className="mt-2 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Shipping
          </span>
          <span className="mt-1 block text-xs font-medium text-foreground">
            {product.shippingCost === 0 ? 'Free' : formatPrice(product.shippingCost, product.currency)}
          </span>
        </div>

        {/* Return Policy */}
        <div className="rounded-xl border border-border bg-secondary/20 p-4 text-center">
          <RefreshCw className="mx-auto h-5 w-5 text-primary/70" />
          <span className="mt-2 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Returns
          </span>
          <span className="mt-1 block text-xs font-medium text-foreground leading-tight">
            {product.returnPolicy}
          </span>
        </div>
      </div>
    </div>
  );
}
