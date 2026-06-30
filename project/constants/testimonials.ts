export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  product: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Lokesh Ganapathy.',
    location: 'Tambaram, Chennai',
    quote:
      'The Wedding Couple box set is absolutely stunning! I was able to customize the hair and dress details, and it made the most special gift. Handcrafted perfection.',
    rating: 5,
    product: 'Wedding Couple Box Set',
  },
  {
    id: 'test-2',
    name: 'James L.',
    location: 'Austin, TX',
    quote:
      "Ordered the Lavender & Lilies Bouquet for Mother's Day. It looks incredibly gorgeous on the dining table, and best of all, it never wilts! 10/10 recommend.",
    rating: 5,
    product: 'Lavender & Lilies Bouquet',
  },
  {
    id: 'test-3',
    name: 'Abinash.',
    location: 'Velachey, Chennai',
    quote:
      'The Mini Frog Swing looks so adorable hanging from my car rearview mirror! It brings a smile to my face every single time I drive. So well-made!',
    rating: 5,
    product: 'Mini Frog Swing Ornament',
  },
];
