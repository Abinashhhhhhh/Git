'use client';

import * as React from 'react';
import Image from 'next/image';
import { Star, MessageCircle, Copy, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/utils/format';
import type { Product } from '@/constants';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailsModal({ product, onClose }: ProductDetailsModalProps) {
  const [copied, setCopied] = React.useState(false);

  if (!product) return null;

  const handleCopyName = async () => {
    try {
      await navigator.clipboard.writeText(`Hi, I'd like to order the "${product.name}"!`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const instagramUrl = 'https://instagram.com/the.crochet.nest._';

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] w-full max-w-2xl overflow-y-auto p-0 sm:rounded-2xl md:max-w-3xl">
        <div className="grid gap-0 md:grid-cols-2">
          {/* Product Image Column */}
          <div className="relative aspect-square w-full bg-secondary md:h-full md:min-h-[400px]">
            <Image
              src={product.image.url}
              alt={product.image.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            {!product.inStock && (
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-sm font-medium text-muted-foreground backdrop-blur">
                Sold out
              </span>
            )}
          </div>

          {/* Product Details Column */}
          <div className="flex flex-col p-6 md:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="w-fit text-xs">
                  {product.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
                  <span>({product.reviewCount} reviews)</span>
                </div>
              </div>

              <DialogHeader className="text-left">
                <DialogTitle className="font-serif text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Details for {product.name}
                </DialogDescription>
              </DialogHeader>

              <span className="text-2xl font-semibold text-foreground">
                {formatPrice(product.price, product.currency)}
              </span>
            </div>

            <hr className="my-4 border-border" />

            <div className="flex-1">
              <h4 className="text-sm font-semibold text-foreground">Description</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✨</span> 100% Handmade with love & care
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">🎀</span> Fully customizable (colors, size, details)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">🎁</span> Perfect for gifting to loved ones
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-secondary/50 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                How to Order
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Since each item is custom made, we take orders exclusively via Instagram DM. Click below to message us!
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="flex-1 gap-2">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Order via DM
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleCopyName}
                className="gap-2 shrink-0"
                aria-label="Copy order message"
              >
                {copied ? (
                  <>
                    <Check className="h-5 w-5 text-green-600 animate-in fade-in zoom-in-50 duration-300" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5" />
                    Copy Order Msg
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
