import type { MetadataRoute } from 'next';
import { menu } from '@/content/menu';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['/', 1],
    ['/menu', 0.9],
    ['/order', 0.8],
    ['/contact', 0.8],
    ['/about', 0.6],
    ['/gallery', 0.6],
    ['/allergen-information', 0.5],
    ['/privacy-policy', 0.2],
    ['/cookie-policy', 0.2],
    ['/terms', 0.2],
    ['/refund-cancellation', 0.2],
    ['/delivery-policy', 0.2],
    ['/accessibility', 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: new URL(path, site.url).toString(), priority })),
    ...menu.map((m) => ({ url: new URL(`/menu/${m.id}`, site.url).toString(), priority: 0.5 })),
  ];
}
