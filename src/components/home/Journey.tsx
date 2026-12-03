import Link from 'next/link';
import { FighterTag } from './FighterTag';
import { Reveal } from '@/components/motion/Reveal';
import { site } from '@/content/site';

const points = [
  { title: 'Plant-based, start to finish', body: 'An almond-milk Alfredo, tofu fried, grilled and wrapped, cheesecakes and tiramisu without a drop of dairy.' },
  { title: 'Made your way', body: 'Several dishes come gluten-free, nut-free or refined-sugar-free on request. Ask when you order.' },
  { title: 'Allergies? Talk to us first', body: 'Each dish lists what we have confirmed. If you have an allergy, call before ordering and we will walk you through it.' },
];

// Two beats the stage model travels through on its way to the switcher.
export function Journey() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 sm:px-6 md:min-h-[92svh] md:grid-cols-2 lg:px-10">
        <Reveal>
          <p data-reveal className="eyebrow text-green">Why DFK</p>
          <h2 data-reveal id="intro-title" className="mt-4 text-[clamp(3.6rem,10vw,9rem)] leading-[0.84] text-green-deep">
            Comfort food, <em className="text-chili">minus the dairy.</em>
          </h2>
          <p data-reveal className="mt-8 max-w-md text-lg leading-relaxed text-ink/85">
            We cook with tofu, plant milks and house-made sauces, and bake desserts in small batches. Our menu card puts it simply:
          </p>
          <p data-reveal className="script mt-4 max-w-md text-3xl leading-tight text-green">{site.tagline}</p>
        </Reveal>
        <div className="relative">
          <div data-stage data-rot="0.2,0.9,-0.28" className="mx-auto h-[44svh] w-[70%] md:h-[62svh]" />
          <FighterTag className="relative mt-4 md:absolute md:bottom-6 md:left-0 md:mt-0" />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-24 sm:px-6 md:min-h-[92svh] md:grid-cols-2 lg:px-10">
        <div data-stage data-rot="-0.25,2.6,0.32" className="order-last mx-auto h-[40svh] w-[70%] md:order-none md:h-[58svh]" />
        <Reveal>
          <ol className="divide-y-2 divide-green-deep border-y-2 border-green-deep">
            {points.map((p, i) => (
              <li key={p.title} data-reveal className="grid grid-cols-[auto_1fr] gap-x-5 py-6">
                <span className="font-display text-6xl leading-none text-matcha sm:text-7xl">{i + 1}</span>
                <div>
                  <h3 className="text-2xl leading-none text-green-deep sm:text-3xl">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link data-reveal href="/about" className="mt-8 inline-flex min-h-11 items-center font-display text-xl uppercase tracking-wide text-green underline decoration-2 underline-offset-8">
            More about the kitchen
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
