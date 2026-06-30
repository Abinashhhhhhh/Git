import * as React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Home } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { ProductPageClient } from '@/components/sections/product/ProductPageClient';
import { getProducts, getProductBySlug } from '@/services';

interface PageProps {
  params: {
    slug: string;
  };
}

// Generate static params for Next.js to pre-compile product paths during build
export async function generateStaticParams() {
  try {
    const products = await getProducts();
    return products.map((product) => ({
      slug: product.slug,
    }));
  } catch (error) {
    console.error('Static params generation error:', error);
    return [];
  }
}

// Dynamic page metadata generation
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product Not Found — The Crochet Nest',
    };
  }

  return {
    title: `${product.name} — The Crochet Nest`,
    description: product.description,
    openGraph: {
      title: `${product.name} — The Crochet Nest`,
      description: product.description,
      images: [
        {
          url: product.image.url,
          alt: product.image.alt,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const product = await getProductBySlug(params.slug);

  // 18. Empty State (If product not found, render beautiful 404 message)
  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
        <Container className="max-w-md text-center py-12 space-y-6 animate-fade-in">
          {/* 404 SVG Illustration */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-rose-50 text-rose-500">
            <svg
              className="h-12 w-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-bold text-foreground">Creations Not Found</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {"We couldn't find the page you were looking for. The crochet pattern might have changed or been removed from our listings."}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link href="/">
                <Home className="h-4 w-4" />
                Back to Shop
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="/#catalog">
                <ArrowLeft className="h-4 w-4" />
                Browse Catalog
              </Link>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return <ProductPageClient product={product} />;
}
