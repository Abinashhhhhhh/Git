'use client';

import * as React from 'react';
import { Search } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProductCard } from '@/components/common/ProductCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { Product, Category } from '@/constants';

interface CatalogProps {
  initialCategory?: string;
  products: Product[];
  categories: Category[];
}

export function Catalog({ initialCategory = '', products, categories }: CatalogProps) {
  const [activeCategory, setActiveCategory] = React.useState(initialCategory);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Sync activeCategory when initialCategory prop changes (e.g. when user clicks a category highlight)
  React.useEffect(() => {
    if (initialCategory !== undefined) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = products.filter((product) => {
    // Category match
    const categorySlug = categories.find((c) => c.name === product.category)?.slug || '';
    const matchesCategory = activeCategory === '' || categorySlug === activeCategory;

    // Search query match
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalog" className="section-padding bg-secondary/10 scroll-mt-20">
      <Container>
        <SectionTitle
          eyebrow="Our Creations"
          title="Handcrafted Shop"
          subtitle="Explore our full collection. Click on any item to view custom options and order via Instagram DM!"
        />

        {/* Filters and Search Bar */}
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-border pb-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeCategory === '' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('')}
              size="sm"
              className="rounded-full"
            >
              All Items
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.slug ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat.slug)}
                size="sm"
                className="rounded-full"
              >
                {cat.name}
              </Button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-sm shrink-0">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium text-muted-foreground">No creations found</p>
            <p className="mt-1 text-sm text-muted-foreground/60">
              Try adjusting your filters or search terms, or DM us on Instagram to request a custom item!
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
