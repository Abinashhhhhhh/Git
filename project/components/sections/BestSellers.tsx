import { Container } from '@/components/common/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProductCard } from '@/components/common/ProductCard';
import { bestSellers } from '@/constants';

export function BestSellers() {
  return (
    <section className="section-padding">
      <Container>
        <SectionTitle
          eyebrow="Loved by our customers"
          title="Best sellers"
          subtitle="The pieces our community keeps coming back to."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
