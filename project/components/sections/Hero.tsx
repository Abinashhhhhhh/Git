import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/constants';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary/40">
      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:py-32">
        <div className="flex flex-col gap-6 animate-fade-in-up">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Handmade in small batches
          </span>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {siteConfig.description}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/shop">
                Shop the collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Our story</Link>
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-soft-lg animate-fade-in">
          <Image
            src="https://images.pexels.com/photos/6957088/pexels-photo-6957088.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Handmade crocheted blanket in warm tones"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
