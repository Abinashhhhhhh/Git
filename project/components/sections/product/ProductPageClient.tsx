'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Share2, Star, ChevronLeft } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/components/providers/CartProvider';

// Import our sub-components
import { StockBadge } from './StockBadge';
import { QuantitySelector } from './QuantitySelector';
import { WishlistButton } from './WishlistButton';
import { AddToCartButton } from './AddToCartButton';
import { BuyNowButton } from './BuyNowButton';
import { ProductInfo } from './ProductInfo';
import { DeliveryCard } from './DeliveryCard';
import { ProductFeatures } from './ProductFeatures';
import { ProductAccordion } from './ProductAccordion';
import { ReviewSection } from './ReviewSection';
import { RelatedProducts } from './RelatedProducts';
import { RecentlyViewed } from './RecentlyViewed';
import { StickyPurchaseCard } from './StickyPurchaseCard';
import { MobileBottomBar } from './MobileBottomBar';

import type { Product } from '@/constants';

interface ProductPageClientProps {
  product: Product;
}

export function ProductPageClient({ product }: ProductPageClientProps) {
  const [quantity, setQuantity] = React.useState(1);
  const { addToCart, setIsCartOpen } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setIsCartOpen(true);
    toast({
      title: 'Added to cart!',
      description: `${quantity}x ${product.name} added to your shopping bag.`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    setIsCartOpen(true);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${product.name} — The Crochet Nest`,
      text: product.description,
      url: window.location.href,
    };

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: 'Link copied!',
          description: 'Product link copied to clipboard.',
        });
      }
    } catch (err) {
      // In case copy fails
      console.error(err);
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied!',
        description: 'Product link copied to clipboard.',
      });
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-12">
      {/* Breadcrumb section */}
      <div className="border-b border-border bg-card/30">
        <Container className="py-4">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/#catalog" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-muted-foreground/60">{product.category}</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold truncate max-w-[120px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </Container>
      </div>

      <Container className="py-8 md:py-12">
        {/* Back Link */}
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Collections
        </Link>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Left Column: Image, Info, Features, Accordions (7 cols) */}
          <div className="lg:col-span-8 space-y-8 animate-fade-in">
            {/* Image & Title Card */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Product Image */}
              <div className="md:col-span-6 relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-secondary shadow-card group">
                <Image
                  src={product.image.url}
                  alt={product.image.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-103"
                />
                {!product.inStock && (
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
                    Sold out
                  </span>
                )}
              </div>

              {/* Product Core Block (Title, Badge, Price, Description) */}
              <div className="md:col-span-6 flex flex-col justify-between py-2">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {product.category}
                    </Badge>
                    <StockBadge stock={product.stock} />
                  </div>

                  <div className="relative">
                    <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground pr-10 md:text-4xl">
                      {product.name}
                    </h1>
                    {/* Share & Wishlist button absolute stack */}
                    <div className="absolute right-0 top-0.5 flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleShare}
                        className="h-9 w-9 rounded-full border border-border bg-background shadow-soft-sm text-muted-foreground hover:text-foreground active:scale-95"
                        aria-label="Share product"
                      >
                        <Share2 className="h-4.5 w-4.5" />
                      </Button>
                      <WishlistButton productId={product.id} />
                    </div>
                  </div>

                  {/* Stars Rating */}
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.round(product.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
                    <span>({product.reviewCount} reviews)</span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-foreground">
                      {formatPrice(product.price, product.currency)}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold">INR</span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                </div>

                {/* Mobile actions block */}
                <div className="mt-6 space-y-4 lg:hidden">
                  <QuantitySelector
                    quantity={quantity}
                    maxStock={product.stock}
                    onChange={setQuantity}
                    className="justify-between"
                  />
                  <div className="flex gap-2">
                    <AddToCartButton onClick={handleAddToCart} disabled={isOutOfStock} />
                    <BuyNowButton onClick={handleBuyNow} disabled={isOutOfStock} />
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* Delivery card highlights */}
            <DeliveryCard />

            {/* Bullet features list */}
            <ProductFeatures />

            <hr className="border-border/60" />

            {/* Informational specs */}
            <ProductInfo product={product} />

            {/* Accordions */}
            <ProductAccordion product={product} />

            <hr className="border-border/60" />

            {/* Reviews */}
            <ReviewSection rating={product.rating} reviewCount={product.reviewCount} />
          </div>

          {/* Right Column: Desktop Sticky Card (4 cols) */}
          <div className="lg:col-span-4 relative">
            <StickyPurchaseCard
              product={product}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          </div>
        </div>

        <hr className="my-16 border-border/60" />

        {/* Related Products Slider */}
        <RelatedProducts category={product.category} currentProductId={product.id} />

        <hr className="my-16 border-border/60" />

        {/* Recently Viewed List */}
        <RecentlyViewed currentProductSlug={product.slug} />
      </Container>

      {/* Floating Mobile Bottom CTA bar */}
      <MobileBottomBar
        product={product}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
    </div>
  );
}
