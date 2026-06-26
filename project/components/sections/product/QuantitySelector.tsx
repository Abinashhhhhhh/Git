import * as React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuantitySelectorProps {
  quantity: number;
  maxStock: number;
  onChange: (value: number) => void;
  className?: string;
}

export function QuantitySelector({ quantity, maxStock, onChange, className }: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (quantity > 1) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < maxStock) {
      onChange(quantity + 1);
    }
  };

  const disabledMinus = quantity <= 1;
  const disabledPlus = quantity >= maxStock || maxStock === 0;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">Qty</span>
      <div className="flex h-10 items-center rounded-lg border border-border bg-card">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabledMinus}
          onClick={handleDecrement}
          className="h-full w-10 rounded-l-lg hover:bg-secondary focus:ring-0 active:scale-95"
          aria-label="Decrease quantity"
        >
          <Minus className="h-3.5 w-3.5" />
        </Button>
        <span className="w-10 text-center text-sm font-medium text-foreground select-none">
          {maxStock === 0 ? 0 : quantity}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabledPlus}
          onClick={handleIncrement}
          className="h-full w-10 rounded-r-lg hover:bg-secondary focus:ring-0 active:scale-95"
          aria-label="Increase quantity"
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
