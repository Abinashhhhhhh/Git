'use client';

import * as React from 'react';
import { ProductCard } from '@/components/common/ProductCard';
import { products } from '@/constants';

interface RecentlyViewedProps {
  currentProductSlug: string;
  className?: string;
}

export function RecentlyViewed({ currentProductSlug, className }: RecentlyViewedProps) {
  const [recentProducts, setRecentProducts] = React.useState<typeof products>([]);

  // Track the viewed product on mount
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('crochet_recently_viewed');
      let viewedSlugs: string[] = stored ? JSON.parse(stored) : [];

      // Remove current slug if already present, to push it to front
      viewedSlugs = viewedSlugs.filter((slug) => slug !== currentProductSlug);
      
      // Add current slug to the front
      viewedSlugs.unshift(currentProductSlug);
      
      // Limit to 5 stored items
      const limitedSlugs = viewedSlugs.slice(0, 5);
      
      localStorage.setItem('crochet_recently_viewed', JSON.stringify(limitedSlugs));

      // Resolve products list to display (excluding current one)
      const resolved = limitedSlugs
        .filter((slug) => slug !== currentProductSlug)
        .map((slug) => products.find((p) => p.slug === slug))
        .filter(Boolean) as typeof products;

      setRecentProducts(resolved);
    } catch (e) {
      console.error('Error tracking recently viewed products:', e);
    }
  }, [currentProductSlug]);

  if (recentProducts.length === 0) return null;

  return (
    <div className={`space-y-6 ${className}`}>
      <h3 className="font-serif text-xl font-bold tracking-tight text-foreground md:text-2xl border-b border-border pb-4">
        Recently Viewed
      </h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {recentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
