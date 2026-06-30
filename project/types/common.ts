export type ID = string;

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface Money {
  amount: number;
  currency: Currency;
}

export interface Image {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Seo {
  title?: string;
  description?: string;
  image?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
