import * as React from 'react';
import { Truck, Package, RefreshCcw, Heart } from 'lucide-react';

export function DeliveryCard() {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Truck className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-foreground">Free Shipping</h4>
          <p className="text-[11px] text-muted-foreground leading-tight">On orders over $50</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Package className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-foreground">Ships Fast</h4>
          <p className="text-[11px] text-muted-foreground leading-tight">In 2–3 business days</p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-border/50 pt-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <RefreshCcw className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-foreground">Easy Returns</h4>
          <p className="text-[11px] text-muted-foreground leading-tight">30-day satisfaction window</p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-border/50 pt-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Heart className="h-5 w-5 fill-primary/10" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-foreground">Handmade Care</h4>
          <p className="text-[11px] text-muted-foreground leading-tight">Stitched with love & detail</p>
        </div>
      </div>
    </div>
  );
}
