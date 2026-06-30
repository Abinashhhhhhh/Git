import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/common/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import type { Category } from '@/constants';

interface CategoryShowcaseProps {
  categories: Category[];
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  return (
    <section className="section-padding">
      <Container>
        <SectionTitle
          eyebrow="Browse by category"
          title="Find your perfect piece"
          subtitle="From cozy blankets to stylish bags, explore our curated collections."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`?category=${category.slug}#catalog`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:shadow-soft-md"
            >
              <Image
                src={category.image.url}
                alt={category.image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="font-serif text-base font-semibold md:text-lg">
                  {category.name}
                </h3>
                {category.productCount > 0 && (
                  <p className="text-xs text-white/80">
                    {category.productCount} items
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
