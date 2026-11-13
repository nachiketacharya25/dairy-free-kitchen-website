'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Photo } from '@/content/images';
import { useRichMotion } from '@/lib/use-media';

const HeroPlane = dynamic(() => import('@/components/three/HeroPlane'), { ssr: false });

// The <Image> is always rendered and is the LCP. On capable desktops a WebGL
// layer (Three.js) fades in over it once its first frame has drawn.
export function HeroVisual({ photo }: { photo: Photo }) {
  const rich = useRichMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!rich || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [rich]);

  return (
    <div
      ref={wrap}
      className="grain relative h-full w-full overflow-hidden bg-cream"
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="object-cover"
      />
      {rich && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <HeroPlane src={photo.src} aspect={photo.width / photo.height} active={inView} hoverRef={hover} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
