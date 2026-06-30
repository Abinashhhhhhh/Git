export const CONTAINER_WIDTH = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1200px',
  '2xl': '1280px',
} as const;

export const DEFAULT_CONTAINER = 'xl';

export const SPACING = {
  section: {
    y: 'py-16 md:py-24',
    ySm: 'py-10 md:py-14',
    yLg: 'py-20 md:py-32',
  },
  container: {
    px: 'px-4 sm:px-6 lg:px-8',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Shop', href: '/#catalog' },
  { label: 'About', href: '/#testimonials' },
  { label: 'Contact', href: '/#newsletter' },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
