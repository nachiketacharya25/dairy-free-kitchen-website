import type { Metadata } from 'next';
import { site } from '@/content/site';

// Per-page metadata. Next replaces (doesn't merge) nested openGraph/twitter
// objects, so every shared field is restated here.
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const images = [image ?? '/opengraph-image'];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', siteName: site.name, title, description, url: path, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
