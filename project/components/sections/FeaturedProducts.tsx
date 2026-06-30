import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProductCard } from '@/components/common/ProductCard';
import { Button } from '@/components/ui/button';
import type { Product } from '@/constants';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="section-padding bg-secondary/30">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Handpicked for you"
            title="Featured products"
            subtitle="A selection of our favorite pieces, chosen for their craftsmanship and character."
            align="left"
          />
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/#catalog">
              View all
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
