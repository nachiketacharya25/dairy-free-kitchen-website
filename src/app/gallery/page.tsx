import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMeta } from '@/lib/seo';
import { photos } from '@/content/images';

export const metadata = pageMeta({
  title: 'Gallery — Vegan Food in Vadodara',
  description: 'Photos of vegan pasta, tofu wraps, dairy-free cheesecakes, brownies and drinks from The Dairy-Free Kitchen, Fatehgunj, Vadodara.',
  path: '/gallery',
  image: photos.tiramisu.src,
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title={<>Straight from <em>our kitchen.</em></>}>
        <p>Dishes as we serve them. Tap any photo to see it larger; use the arrow keys to move between them.</p>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10">
        <GalleryGrid />
      </div>
    </>
  );
}
