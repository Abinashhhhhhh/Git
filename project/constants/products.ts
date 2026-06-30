import type { Image } from '@/types';

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: 'INR';
  image: Image;
  category: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  description: string;
  stock: number;
  material: string;
  handmade: boolean;
  estimatedDelivery: string;
  shippingCost: number;
  returnPolicy: string;
}

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Cozy Teddy Bear',
    slug: 'cozy-teddy-bear',
    price: 799,
    currency: 'INR',
    image: {
      url: '/images/crochet_teddy_bear.png',
      alt: 'Cozy brown crocheted teddy bear plush',
    },
    category: "Lil' Cuties 🧸",
    rating: 5.0,
    reviewCount: 24,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    description: 'This super soft, fluffy teddy bear amigurumi is crocheted with premium plush velvet yarn, making it the perfect cuddle companion. Features child-safe eyes and a hand-stitched cute snout.',
    stock: 12,
    material: '100% Premium Velvet Yarn',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 0,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-2',
    name: 'Lavender & Lilies Bouquet',
    slug: 'lavender-lilies-bouquet',
    price: 1299,
    currency: 'INR',
    image: {
      url: '/images/crochet_blooms_bouquet.png',
      alt: 'Everlasting crocheted lily and lavender flower bouquet',
    },
    category: 'Blooms 🌷',
    rating: 4.9,
    reviewCount: 18,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    description: 'A stunning, everlasting bouquet featuring hand-crocheted white lilies and detailed purple lavender sprigs. Wrapped in premium paper, it makes a gorgeous, zero-maintenance gift.',
    stock: 5,
    material: 'Soft Acrylic & Cotton Yarn Blend',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 0,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-3',
    name: 'Fluffy Penguin',
    slug: 'fluffy-penguin',
    price: 599,
    currency: 'INR',
    image: {
      url: '/images/crochet_penguin.png',
      alt: 'Cute amigurumi light-blue and white crocheted penguin',
    },
    category: "Lil' Cuties 🧸",
    rating: 5.0,
    reviewCount: 12,
    isFeatured: true,
    isBestSeller: false,
    inStock: false,
    description: 'An adorable little blue penguin amigurumi wearing a cozy matching striped scarf. Handcrafted with high-quality soft cotton yarn and stuffed to perfection.',
    stock: 0,
    material: 'Premium Soft Cotton Yarn',
    handmade: true,
    estimatedDelivery: 'July 3 - July 6',
    shippingCost: 4.99,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-4',
    name: 'Spider-Man & Gwen Duo',
    slug: 'spiderman-gwen-duo',
    price: 1499,
    currency: 'INR',
    image: {
      url: '/images/crochet_spiderman_gwen.png',
      alt: 'Handmade Spider-Man and Spider-Gwen amigurumi dolls',
    },
    category: 'Custom Dolls 🧑‍🎨',
    rating: 4.9,
    reviewCount: 15,
    isFeatured: true,
    isBestSeller: false,
    inStock: true,
    description: 'A custom-made pair of amigurumi dolls of Spider-Man and Spider-Gwen! Extremely detailed stitch patterns with signature masks and colors. The perfect gift for Marvel fans.',
    stock: 3,
    material: '100% Cotton Yarn',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 0,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-5',
    name: 'Wedding Couple Box Set',
    slug: 'wedding-couple-box-set',
    price: 2499,
    currency: 'INR',
    image: {
      url: '/images/crochet_wedding_dolls.png',
      alt: 'Handmade crocheted wedding couple dolls in gift box',
    },
    category: 'Custom Dolls 🧑‍🎨',
    rating: 5.0,
    reviewCount: 32,
    isFeatured: false,
    isBestSeller: true,
    inStock: true,
    description: 'A beautiful, fully customizable crocheted wedding couple set presented in a rustic gift box. Includes a groom in a classic suit and a bride in a detailed floral-laced wedding gown. Customize hair, suit colors, and dress details!',
    stock: 2,
    material: 'Premium Fine Mercerized Cotton',
    handmade: true,
    estimatedDelivery: 'July 5 - July 10 (Custom made)',
    shippingCost: 0,
    returnPolicy: 'Custom items are non-refundable',
  },
  {
    id: 'prod-6',
    name: 'Daisy Chick',
    slug: 'daisy-chick',
    price: 399,
    currency: 'INR',
    image: {
      url: '/images/crochet_chick.png',
      alt: 'Tiny yellow crocheted chick holding a daisy',
    },
    category: "Lil' Cuties 🧸",
    rating: 4.8,
    reviewCount: 9,
    isFeatured: false,
    isBestSeller: true,
    inStock: true,
    description: 'A cute little yellow chick holding a tiny crocheted white daisy flower. A pocket-sized bundle of joy that brings sunshine wherever it goes.',
    stock: 15,
    material: 'Soft Cotton Yarn',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 2.99,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-7',
    name: 'Mini Frog Swing Ornament',
    slug: 'mini-frog-swing-ornament',
    price: 349,
    currency: 'INR',
    image: {
      url: '/images/crochet_frog_swing.png',
      alt: 'Round green crocheted frog on wooden swing',
    },
    category: 'Keychains & Access. 🎀',
    rating: 4.9,
    reviewCount: 21,
    isFeatured: false,
    isBestSeller: true,
    inStock: true,
    description: 'A round, chubby green frog sitting happily on a mini wooden swing. Perfect for hanging on car rearview mirrors, office monitors, desks, or bedroom windows.',
    stock: 8,
    material: 'Premium Cotton & Wood',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 2.99,
    returnPolicy: '30-day returns',
  },
  {
    id: 'prod-8',
    name: 'Cherry Keychains',
    slug: 'cherry-keychains',
    price: 249,
    currency: 'INR',
    image: {
      url: '/images/crochet_cherry_keychain.png',
      alt: 'Crocheted light-blue cherry keychain charms with green leaves',
    },
    category: 'Keychains & Access. 🎀',
    rating: 4.7,
    reviewCount: 14,
    isFeatured: false,
    isBestSeller: true,
    inStock: true,
    description: 'Add a pop of sweetness to your bag or keys with these handmade light-blue cherry keychain charms. Features detailed double green leaves and sturdy keyring attachment.',
    stock: 25,
    material: 'Cotton Yarn & Stainless Steel Ring',
    handmade: true,
    estimatedDelivery: 'July 2 - July 5',
    shippingCost: 1.99,
    returnPolicy: '30-day returns',
  },
];

export const featuredProducts = products.filter((p) => p.isFeatured);
export const bestSellers = products.filter((p) => p.isBestSeller);
