'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ProductDetailsModal } from './ProductDetailsModal';
import { products } from '@/constants';

interface ProductModalManagerProps {
  selectedProductSlug?: string;
}

export function ProductModalManager({ selectedProductSlug }: ProductModalManagerProps) {
  const router = useRouter();

  const product = React.useMemo(() => {
    if (!selectedProductSlug) return null;
    return products.find((p) => p.slug === selectedProductSlug) || null;
  }, [selectedProductSlug]);

  const handleClose = () => {
    // Remove the product parameter from URL search params
    const params = new URLSearchParams(window.location.search);
    params.delete('product');
    
    // Replace current URL path
    const searchString = params.toString();
    const newUrl = window.location.pathname + (searchString ? `?${searchString}` : '');
    
    router.replace(newUrl, { scroll: false });
  };

  return <ProductDetailsModal product={product} onClose={handleClose} />;
}
