export const siteConfig = {
  name: 'The Crochet Nest',
  tagline: 'Crocheted with Love 🌼',
  description:
    'Customizable & Perfect for Gifting! Adorable plushies, gorgeous crochet bouquets, custom character dolls, and cute keychains. Handcrafted with love. DM us to grab yours! 🎀',
  url: 'https://instagram.com/the.crochet.nest._',
  locale: 'en_US',
  links: {
    shop: '#shop',
    about: '#about',
    contact: 'https://instagram.com/the.crochet.nest._',
  },
  social: {
    instagram: 'https://instagram.com/the.crochet.nest._',
    etsy: '',
    pinterest: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
