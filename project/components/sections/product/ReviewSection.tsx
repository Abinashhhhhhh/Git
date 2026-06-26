import * as React from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

interface ReviewSectionProps {
  rating: number;
  reviewCount: number;
  className?: string;
}

const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Emily K.',
    rating: 5,
    date: 'June 18, 2026',
    title: 'Cutest bear ever!',
    comment: 'It is so incredibly soft and squishy! The yarn texture feels premium, and you can tell it was stitched with absolute care. Bought it for my toddler and they take it everywhere. Excellent work!',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Michael T.',
    rating: 5,
    date: 'May 24, 2026',
    title: 'Exceeded my expectations',
    comment: 'Very high quality amigurumi. Safe locking eyes are a huge plus. The colors are exactly as shown in the picture, and it arrived in a very cute cardboard box wrapping. I will buy more!',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Sarah D.',
    rating: 4,
    date: 'April 12, 2026',
    title: 'Lovely gift',
    comment: 'Extremely cute crochet work. It takes a few days to ship but is definitely worth the wait. It looks great sitting on my desk shelf.',
    verified: true,
  },
];

export function ReviewSection({ rating, reviewCount, className }: ReviewSectionProps) {
  // Mock distributions
  const distributions = [
    { stars: 5, percentage: 85 },
    { stars: 4, percentage: 10 },
    { stars: 3, percentage: 5 },
    { stars: 2, percentage: 0 },
    { stars: 1, percentage: 0 },
  ];

  return (
    <div className={`space-y-8 ${className}`}>
      <h3 className="font-serif text-xl font-bold tracking-tight text-foreground md:text-2xl border-b border-border pb-4">
        Customer Reviews
      </h3>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Rating Summary Card (4 cols) */}
        <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center shadow-soft-sm">
          <span className="text-5xl font-extrabold text-foreground">{rating.toFixed(1)}</span>
          
          {/* Stars */}
          <div className="mt-2 flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.round(rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
          
          <span className="mt-2 text-sm text-muted-foreground font-medium">
            Based on {reviewCount} reviews
          </span>
        </div>

        {/* Rating Breakdown (8 cols) */}
        <div className="md:col-span-8 flex flex-col justify-center gap-2">
          {distributions.map((dist) => (
            <div key={dist.stars} className="flex items-center gap-3 text-sm">
              <span className="w-12 font-medium text-muted-foreground flex items-center gap-1 shrink-0">
                {dist.stars} <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              </span>
              <div className="h-2 flex-1 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: `${dist.percentage}%` }} />
              </div>
              <span className="w-8 text-right font-medium text-muted-foreground">{dist.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review List */}
      <div className="mt-8 space-y-6">
        {MOCK_REVIEWS.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl border border-border bg-card p-5 space-y-3 shadow-soft-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs uppercase">
                    {review.author.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{review.author}</h4>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1">
              <h5 className="text-sm font-bold text-foreground">{review.title}</h5>
              <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
            </div>

            {/* Footer / Likes */}
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
              <div className="flex items-center gap-1">
                {review.verified && (
                  <span className="font-semibold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">
                    Verified Purchase
                  </span>
                )}
              </div>
              <button className="flex items-center gap-1 hover:text-foreground transition-colors duration-200">
                <ThumbsUp className="h-3 w-3" />
                Helpful
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
