import { Star, Quote } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Card, CardContent } from '@/components/ui/card';
import { testimonials } from '@/constants';

export function Testimonials() {
  return (
    <section className="section-padding bg-secondary/30">
      <Container>
        <SectionTitle
          eyebrow="Kind words"
          title="What our customers say"
          subtitle="Real reviews from people who brought a little handmade warmth into their homes."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="flex flex-col gap-4 rounded-2xl border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-8 w-8 text-primary/30" />
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>

              <CardContent className="flex-1 p-0">
                <p className="text-sm leading-relaxed text-foreground/80">
                  “{testimonial.quote}”
                </p>
              </CardContent>

              <div className="border-t border-border pt-4">
                <p className="font-serif text-sm font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.location} · {testimonial.product}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
