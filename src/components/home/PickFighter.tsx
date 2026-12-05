'use client';
import Link from 'next/link';
import { AddToOrder } from '@/components/menu/AddToOrder';
import { useWorld } from '@/components/world/WorldProvider';
import { fighterOf, fighters } from '@/components/world/fighters';
import { categoryName, formatPrice } from '@/content/menu';

// The switcher: pick a dish and the stage model, the colour world and the
// details all change with it.
export function PickFighter() {
  const { world, setWorld } = useWorld();
  const { item, short } = fighterOf(world);
  return (
    <section aria-labelledby="pick-title" className="relative isolate overflow-hidden bg-world py-20 text-on-world md:min-h-svh md:py-28">
      <p aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 whitespace-nowrap text-center font-display text-[30vw] leading-none opacity-[0.13]">
        {short}
      </p>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <h2 id="pick-title" className="text-[clamp(3.4rem,9vw,8rem)] leading-[0.84]">
          Three house <em>favourites</em>
        </h2>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_1.1fr_1fr]">
          <div role="group" aria-label="Choose a dish" className="flex gap-2 md:flex-col md:gap-3">
            {fighters.map((f, i) => (
              <button
                key={f.world}
                type="button"
                aria-pressed={f.world === world}
                onClick={() => setWorld(f.world)}
                className="group flex min-h-12 flex-1 items-baseline gap-3 border-2 border-current px-3 py-2 text-left font-display text-xl uppercase leading-none transition-[background-color,color,translate] duration-300 hover:-translate-y-0.5 aria-pressed:bg-on-world aria-pressed:text-world sm:text-3xl md:flex-none md:px-5 md:py-4 md:text-5xl"
              >
                <span className="hidden text-base opacity-70 md:inline">0{i + 1}</span>
                {f.short}
              </button>
            ))}
          </div>

          <div data-stage data-rot="0.18,0.3,0" className="mx-auto h-[40svh] w-full md:h-[60svh]" />

          <div key={item.id} className="press border-2 border-green-deep bg-cream p-6 text-ink motion-safe:animate-[pop_0.5s_var(--ease-out-expo)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-green">{categoryName(item.category)}</p>
                <h3 className="mt-2 text-4xl leading-[0.9] text-green-deep">{item.name}</h3>
              </div>
              <span className="sticker w-20 shrink-0 bg-pop text-2xl text-cream">{formatPrice(item.price)}</span>
            </div>
            {item.description && <p className="mt-4 leading-relaxed text-ink/85">{item.description}</p>}
            {item.variants && <p className="mt-4 text-sm font-semibold text-green-deep">{item.variants.join(' · ')}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <AddToOrder item={item} />
              <Link href={`/menu/${item.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-green underline underline-offset-4">
                Full details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
