import * as React from 'react';
import { Check } from 'lucide-react';

interface ProductFeaturesProps {
  features?: string[];
  className?: string;
}

const DEFAULT_FEATURES = [
  '100% Handcrafted crochet work',
  'Premium, irritation-free cotton yarn',
  'Ultra-soft hypoallergenic fiber filling',
  'Safety-locking plastic eyes (safe for kids)',
  'Gently hand-washable for easy cleaning',
];

export function ProductFeatures({ features = DEFAULT_FEATURES, className }: ProductFeaturesProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Key Features
      </h4>
      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-foreground">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Check className="h-3 w-3 stroke-[3]" />
            </div>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
