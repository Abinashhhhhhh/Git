import type { Image } from '@/types';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: Image;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: "Lil' Cuties 🧸",
    slug: 'lil-cuties',
    description: 'Adorable crocheted amigurumi toys and plushies',
    image: {
      url: '/images/crochet_teddy_bear.png',
      alt: 'Cozy brown crocheted teddy bear plush',
    },
    productCount: 4,
  },
  {
    id: 'cat-2',
    name: 'Blooms 🌷',
    slug: 'blooms',
    description: 'Beautiful evergreen crocheted flower bouquets and stems',
    image: {
      url: '/images/crochet_blooms_bouquet.png',
      alt: 'Gorgeous crocheted lily and lavender flower bouquet',
    },
    productCount: 2,
  },
  {
    id: 'cat-3',
    name: 'Keychains & Access. 🎀',
    slug: 'keychains-accessories',
    description: 'Cute charms, keychains, and everyday accessories',
    image: {
      url: '/images/crochet_cherry_keychain.png',
      alt: 'Adorable crocheted blue cherry keychain charms',
    },
    productCount: 3,
  },
  {
    id: 'cat-4',
    name: 'Custom Dolls 🧑‍🎨',
    slug: 'custom-dolls',
    description: 'Personalized character, anime, F1, and couple wedding dolls',
    image: {
      url: '/images/crochet_wedding_dolls.png',
      alt: 'Handmade crocheted wedding couple dolls',
    },
    productCount: 3,
  },
];
