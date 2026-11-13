import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { LeafSprig } from '@/components/motion/LeafSprig';
import { Parallax } from '@/components/motion/Parallax';
import { photos } from '@/content/images';
import { site } from '@/content/site';

const points = [
  {
    title: 'Plant-based, start to finish',
    body: 'An almond-milk Alfredo, tofu fried, grilled and wrapped, cheesecakes and tiramisu without a drop of dairy.',
  },
  {
    title: 'Made your way',
    body: 'Several dishes come gluten-free, nut-free or refined-sugar-free on request. Ask when you order.',
  },
  {
    title: 'Allergies? Talk to us first',
    body: 'Each dish lists what we have confirmed. If you have an allergy, call before ordering and we will walk you through it.',
  },
];

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden py-24 lg:py-36">
      <LeafSprig className="pointer-events-none absolute -left-8 top-16 w-56 text-green/25 lg:w-80" />
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-6 lg:pt-10">
          <p className="eyebrow text-green-soft">Why DFK</p>
          <SplitHeading id="intro-title" className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.98] text-green-deep">
            Comfort food, <em>minus the dairy.</em>
          </SplitHeading>
          <Reveal>
            <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-ink/80">
              We cook with tofu, plant milks and house-made sauces, and bake desserts in small batches. Our menu card puts it simply:
            </p>
            <blockquote data-reveal className="mt-6 border-l-2 border-green pl-5 font-display text-2xl italic text-green-deep">
              {site.tagline}
            </blockquote>
            <ul className="mt-12 grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {points.map((p, i) => (
                <li key={p.title} data-reveal>
                  <p className="font-display text-sm text-green-soft">0{i + 1}</p>
                  <h3 className="mt-1 text-xl font-semibold text-green-deep [font-family:var(--font-sans)] tracking-normal">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
            <Link data-reveal href="/about" className="mt-10 inline-flex min-h-11 items-center font-semibold text-green underline decoration-green/30 underline-offset-8 hover:decoration-green">
              More about the kitchen
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <Parallax speed={10} className="col-span-8 col-start-1">
              <div className="grain relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <Image src={photos.alfredo.src} alt={photos.alfredo.alt} fill sizes="(min-width: 1024px) 32vw, 66vw" className="object-cover" />
              </div>
            </Parallax>
            <Parallax speed={26} className="col-span-6 col-start-7 -mt-40 sm:-mt-56">
              <div className="menu-frame bg-paper p-2">
                <div className="grain relative aspect-square overflow-hidden">
                  <Image src={photos.tiramisu.src} alt={photos.tiramisu.alt} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
                </div>
              </div>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
