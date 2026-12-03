'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AddToOrder } from '@/components/menu/AddToOrder';
import { btn } from '@/components/ui/styles';
import { cutoutOf } from '@/content/images';
import { formatPrice, menu } from '@/content/menu';

const pool = menu.filter((m) => m.available && m.price !== null);

// "Can't decide?" A slot-style reel over the real menu. Lands on one dish.
export function SpinPick() {
  const [index, setIndex] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const spin = () => {
    const target = Math.floor(Math.random() * pool.length);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setIndex(target);
    setSpinning(true);
    const steps = 18;
    const tick = (n: number) => {
      setIndex((target - (steps - n) + pool.length * 2) % pool.length);
      if (n === steps) return setSpinning(false);
      timer.current = setTimeout(() => tick(n + 1), 55 + (n / steps) ** 2.4 * 330); // slows to a stop
    };
    tick(0);
  };

  const item = index === null ? null : pool[index];
  const cut = item?.image ? cutoutOf(item.image) : null;

  return (
    <section aria-labelledby="spin-title" className="bg-green-deep py-24 text-cream lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
        <div>
          <h2 id="spin-title" className="text-[clamp(3.4rem,9vw,8rem)] leading-[0.84]">
            Can&apos;t decide? <em className="text-butter">Spin it.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg text-cream/80">One tap, one dish off the real menu. No take-backs. (Fine, unlimited take-backs.)</p>
          <button type="button" onClick={spin} disabled={spinning} className={`${btn.light} mt-8 !min-h-14 !bg-butter !px-10 !text-2xl !text-green-deep`}>
            {item ? 'Spin again' : 'Spin the menu'}
          </button>
        </div>

        <div className="relative border-2 border-cream/40 p-6 sm:p-8">
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-matcha">
            {cut ? (
              <Image key={cut.src} src={cut.src} alt={cut.alt} width={cut.width} height={cut.height} sizes="(min-width: 768px) 30rem, 90vw" className={`max-h-[88%] w-auto max-w-[88%] object-contain drop-shadow-[0_16px_12px_rgba(20,26,14,0.4)] ${spinning ? 'blur-[2px]' : 'motion-safe:animate-[pop_0.5s_var(--ease-out-expo)]'}`} />
            ) : (
              <span aria-hidden className="font-display text-[9rem] leading-none text-cream/90">{item ? item.name[0] : '?'}</span>
            )}
            {item && !spinning && <span className="sticker absolute right-4 top-4 w-20 bg-butter text-2xl text-green-deep">{formatPrice(item.price)}</span>}
          </div>
          <p aria-live="polite" className="mt-5 min-h-[2.2em] font-display text-4xl uppercase leading-[0.95] sm:text-5xl">
            {item ? item.name : 'Your order is in there somewhere'}
          </p>
          {item && !spinning && (
            <div className="mt-5 flex flex-wrap items-center gap-4 [&_button]:!bg-cream [&_button]:!text-green-deep [&_select]:!text-ink">
              <AddToOrder item={item} />
              <Link href={`/menu/${item.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
                See the dish
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
