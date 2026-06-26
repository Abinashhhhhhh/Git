import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Container } from '@/components/common/Container';

export function LoadingSkeleton() {
  return (
    <Container className="py-8 md:py-12 animate-pulse space-y-12">
      {/* Breadcrumb skeleton */}
      <Skeleton className="h-4 w-40 rounded" />

      {/* Main product column grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Image column (5 cols) */}
        <div className="lg:col-span-6">
          <Skeleton className="aspect-square w-full rounded-2xl" />
        </div>

        {/* Product details column (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-10 w-3/4 rounded-lg" />
            <Skeleton className="h-8 w-32 rounded" />
          </div>

          <hr className="border-border" />

          {/* Description skeleton */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-2/3 rounded" />
          </div>

          {/* Quantity selector & buttons skeleton */}
          <div className="space-y-4 pt-4">
            <Skeleton className="h-10 w-32 rounded-lg" />
            <div className="space-y-2.5">
              <Skeleton className="h-12 w-full rounded-xl" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          </div>

          {/* Delivery Card skeleton */}
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </div>

      <hr className="border-border" />

      {/* Product Accordion skeleton */}
      <div className="space-y-4 max-w-2xl">
        <Skeleton className="h-12 w-full rounded" />
        <Skeleton className="h-12 w-full rounded" />
        <Skeleton className="h-12 w-full rounded" />
      </div>
    </Container>
  );
}
