import * as React from 'react';
import { Container } from '@/components/common/Container';
import { ProductCard } from '@/components/common/ProductCard';
import { products } from '@/constants';

interface RelatedProductsProps {
  category: string;
  currentProductId: string;
  className?: string;
}

export function RelatedProducts({ category, currentProductId, className }: RelatedProductsProps) {
  const related = React.useMemo(() => {
    // 1. Get products in the same category, excluding the current one
    let items = products.filter((p) => p.category === category && p.id !== currentProductId);
    
    // 2. If we have less than 4 products, fill it with other featured products
    if (items.length < 4) {
      const additional = products.filter(
        (p) => p.id !== currentProductId && !items.find((item) => item.id === p.id)
      );
      items = [...items, ...additional].slice(0, 4);
    }
    
    return items.slice(0, 4);
  }, [category, currentProductId]);

  return (
    <div className={`space-y-6 ${className}`}>
      <h3 className="font-serif text-xl font-bold tracking-tight text-foreground md:text-2xl border-b border-border pb-4">
        You May Also Like
      </h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
