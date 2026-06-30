import { Hero } from '@/components/sections/Hero';
import { CategoryShowcase } from '@/components/sections/CategoryShowcase';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { Catalog } from '@/components/sections/Catalog';
import { Testimonials } from '@/components/sections/Testimonials';
import { Newsletter } from '@/components/sections/Newsletter';
import { getCategories, getFeaturedProducts, getProducts } from '@/services';

export const revalidate = 3600; // revalidate static pages hourly

export default async function Home({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  // Fetch dynamic collections from MongoDB
  const [categories, featuredProducts, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getProducts(),
  ]);

  return (
    <>
      <Hero />
      <CategoryShowcase categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <Catalog 
        initialCategory={searchParams.category} 
        products={products}
        categories={categories}
      />
      <Testimonials />
      <Newsletter />
    </>
  );
}
