'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useRichMotion } from '@/lib/use-media';
import { photos } from '@/content/images';

const PhotoRing = dynamic(() => import('@/components/three/PhotoRing'), { ssr: false });

const ringPhotos = [
  photos.tofuTikka, photos.biscoffJar, photos.arrabbiata, photos.mangoShake, photos.fudgyBrownie,
  photos.tofuFritters, photos.pineappleCake, photos.potatoWedges, photos.blueberryJar, photos.bananaLoaf,
  photos.alfredo, photos.cookies,
];

// A 3D ring of real DFK photos (Three.js) on capable desktops; a swipeable row elsewhere.
export function GalleryRing() {
  const rich = useRichMotion();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [inView, setInView] = useState(false);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (st) => (progress.current = st.progress),
      });
    },
    { scope: section },
  );

  useEffect(() => {
    if (!section.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '200px' });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} aria-labelledby="gallery-title" className="relative overflow-hidden bg-cream py-24 lg:py-28">
      <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <div>
          <p className="eyebrow text-green-soft">Gallery</p>
          <SplitHeading id="gallery-title" className="mt-3 text-5xl text-green-deep sm:text-6xl">
            Straight from our kitchen
          </SplitHeading>
          {rich && <p className="mt-3 text-sm text-muted">Drag to spin.</p>}
        </div>
        <Link href="/gallery" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-green">
          See the gallery <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>

      {rich ? (
        <div className="relative mt-4 h-[34rem]">{inView && <PhotoRing photos={ringPhotos} progressRef={progress} active={inView} />}</div>
      ) : (
        <ul tabIndex={0} aria-label="Photos from our kitchen (scrolls sideways)" className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6">
          {ringPhotos.slice(0, 8).map((p) => (
            <li key={p.src} className="relative aspect-[4/5] w-[62vw] max-w-xs shrink-0 snap-center overflow-hidden rounded-2xl">
              <Image src={p.src} alt={p.alt} fill sizes="62vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
