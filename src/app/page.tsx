import { Hero } from '@/components/home/Hero';
import { QuickActions } from '@/components/home/QuickActions';
import { BrandIntro } from '@/components/home/BrandIntro';
import { SignatureStrip } from '@/components/home/SignatureStrip';
import { GalleryRing } from '@/components/home/GalleryRing';
import { OrderBand } from '@/components/home/OrderBand';
import { LocationBlock } from '@/components/home/LocationBlock';
import { Marquee } from '@/components/motion/Marquee';
import { menu } from '@/content/menu';

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <div aria-hidden className="mt-20 border-y border-line py-6 font-display text-4xl italic text-green-deep/80 sm:text-5xl">
        <Marquee items={menu.filter((m) => m.price !== null).slice(0, 14).map((m) => m.name)} />
      </div>
      <BrandIntro />
      <SignatureStrip />
      <GalleryRing />
      <OrderBand />
      <LocationBlock />
    </>
  );
}
