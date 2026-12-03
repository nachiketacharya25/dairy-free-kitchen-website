'use client';
import { useWorld } from '@/components/world/WorldProvider';
import { fighterOf } from '@/components/world/fighters';
import { formatPrice } from '@/content/menu';

// Price sticker + leader-line label for whichever dish is on the stage.
export function FighterTag({ className = '' }: { className?: string }) {
  const { item } = fighterOf(useWorld().world);
  return (
    <div className={`pointer-events-none z-40 flex items-start gap-3 ${className}`}>
      <span className="sticker w-20 shrink-0 bg-pop text-2xl text-cream sm:w-24 sm:text-3xl">{formatPrice(item.price)}</span>
      <span className="mt-6 hidden h-px w-10 bg-green-deep sm:block" aria-hidden />
      <p className="mt-3 max-w-[12rem] text-sm font-semibold leading-snug text-green-deep">
        <span className="block font-display text-xl">{item.name}</span>
        {item.variants ? item.variants.join(' · ') : item.description}
      </p>
    </div>
  );
}
