import type { SiteConfig } from '@/lib/types';

export const siteConfig: SiteConfig = {
  name: 'VolConnect',
  description: 'Connect with Causes that Matter.',
  url: 'http://localhost:3000',
  mainNav: [
    {
      title: 'Events',
      href: '/events',
    },
    {
      title: 'NGOs',
      href: '/#',
    },
    {
      title: 'About Us',
      href: '/#about',
    },
  ],
};
