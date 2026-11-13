'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { HeroVisual } from './HeroVisual';
import { Magnetic } from '@/components/motion/Magnetic';
import { btn } from '@/components/ui/styles';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { getItem, formatPrice } from '@/content/menu';
import { site } from '@/content/site';

const heroDish = getItem('chilli-oil-garlic')!;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        const split = SplitText.create('[data-hero-title]', { type: 'lines,words', mask: 'lines' });
        tl.from('[data-hero-frame]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' })
          .from('[data-hero-img]', { scale: 1.25, duration: 2.2 }, '<')
          .from(split.words, { yPercent: 115, duration: 1.2, stagger: 0.06 }, 0.25)
          .from('[data-hero-fade]', { autoAlpha: 0, y: 18, duration: 1, stagger: 0.08 }, 0.7);
        // Gentle parallax as the hero scrolls away.
        gsap.to('[data-hero-img]', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-5">
          <p data-hero-fade className="eyebrow flex items-center gap-2 text-green-soft">
            <MapPin className="size-3.5" aria-hidden /> Fatehgunj · Vadodara
          </p>
          <h1 id="hero-title" data-hero-title className="mt-5 font-display text-[clamp(3.1rem,8.5vw,6.4rem)] leading-[0.92] text-green-deep">
            The <span className="whitespace-nowrap">Dairy-Free</span> <em>Kitchen</em>
          </h1>
          <p data-hero-fade className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            Plant-based pasta, tofu wraps and small-batch desserts, all cooked without dairy.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/menu" className={btn.primary}>
                Explore Menu <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Magnetic>
            {(site.ordering.zomato || site.ordering.whatsapp) && (
              <Link href="/order" className={btn.secondary}>
                Order Online
              </Link>
            )}
          </div>
          <p data-hero-fade className="mt-8 font-display text-lg italic text-muted">{site.tagline}</p>
        </div>

        <div className="lg:col-span-7">
          <figure className="menu-frame p-2 sm:p-3">
            <div data-hero-frame className="relative aspect-[16/11] overflow-hidden lg:aspect-[1179/634]">
              <div data-hero-img className="absolute inset-0">
                <HeroVisual photo={heroDish.image!} />
              </div>
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 px-1 pt-3 text-sm">
              <Link href={`/menu/${heroDish.id}`} className="small-caps text-lg text-green-deep underline-offset-4 hover:underline">
                {heroDish.name}
              </Link>
              <span className="tabular-nums text-muted">{formatPrice(heroDish.price)}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
