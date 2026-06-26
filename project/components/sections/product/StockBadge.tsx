import * as React from 'react';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Check, AlertTriangle, AlertCircle } from 'lucide-react';

interface StockBadgeProps {
  stock: number;
  className?: string;
}

export function StockBadge({ stock, className }: StockBadgeProps) {
  if (stock > 5) {
    return (
      <Badge
        variant="outline"
        className={cn(
          'gap-1.5 border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400',
          className,
        )}
      >
        <Check className="h-3 w-3 stroke-[2.5]" />
        In Stock
      </Badge>
    );
  }

  if (stock > 0) {
    return (
      <Badge
        variant="outline"
        className={cn(
          'gap-1.5 border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400 animate-pulse',
          className,
        )}
      >
        <AlertTriangle className="h-3 w-3 stroke-[2.5]" />
        Only {stock} Left
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1.5 border-destructive/20 bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive',
        className,
      )}
    >
      <AlertCircle className="h-3 w-3 stroke-[2.5]" />
      Out of Stock
    </Badge>
  );
}
