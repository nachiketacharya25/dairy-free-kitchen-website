'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { DishCard } from '@/components/menu/DishCard';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { featured } from '@/content/menu';

// Signature dishes. Desktop: the section pins and the row travels sideways with
// scroll (GSAP ScrollTrigger). Touch / reduced motion: a native swipe row.
export function SignatureStrip() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.parentElement!.clientWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to('[data-strip-progress]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => ScrollTrigger.refresh();
    },
    { scope: section },
  );

  return (
    <section ref={section} aria-labelledby="signature-title" className="overflow-hidden bg-cream py-20 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <div>
          <p className="eyebrow text-green-soft">From the menu</p>
          <SplitHeading id="signature-title" className="mt-3 text-5xl text-green-deep sm:text-6xl">
            Signature plates
          </SplitHeading>
        </div>
        <Link href="/menu" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-green">
          Full menu <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>

      <div className="mt-10 lg:mt-12">
        <ul
          ref={track}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-6 lg:snap-none lg:overflow-visible lg:pb-0 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-10"
        >
          {featured.map((item) => (
            <li key={item.id} className="w-[80vw] max-w-sm shrink-0 snap-center sm:w-[44vw] lg:w-[23rem]">
              <DishCard item={item} />
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden className="mx-auto mt-10 hidden w-full max-w-7xl px-10 lg:block">
        <div className="h-px bg-line">
          <div data-strip-progress className="h-px origin-left scale-x-0 bg-green" />
        </div>
      </div>
    </section>
  );
}
