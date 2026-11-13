'use client';
import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

// Fades/rises every [data-reveal] child as it scrolls into view, in batches.
export function Reveal({ children, as = 'div', className }: { children: ReactNode; as?: 'div' | 'section' | 'ul' | 'ol'; className?: string }) {
  const Tag = as as 'div';
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', ref.current);
      gsap.set(items, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
