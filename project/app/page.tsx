import { Hero } from '@/components/sections/Hero';
import { InstagramHighlights } from '@/components/sections/InstagramHighlights';
import { CategoryShowcase } from '@/components/sections/CategoryShowcase';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { Catalog } from '@/components/sections/Catalog';
import { Testimonials } from '@/components/sections/Testimonials';
import { Newsletter } from '@/components/sections/Newsletter';

export default function Home({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  return (
    <>
      <Hero />
      <InstagramHighlights />
      <CategoryShowcase />
      <FeaturedProducts />
      <Catalog initialCategory={searchParams.category} />
      <Testimonials />
      <Newsletter />
    </>
  );
}
