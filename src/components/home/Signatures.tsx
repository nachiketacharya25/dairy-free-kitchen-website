import Image from 'next/image';
import Link from 'next/link';
import { TiltCard } from '@/components/motion/TiltCard';
import { cutoutOf } from '@/content/images';
import { categoryName, featured, formatPrice } from '@/content/menu';

// Poster cards for the featured dishes: flat colour, cut-out photo, price sticker.
const skins = [
  { card: 'bg-matcha text-cream', small: 'text-ink', sticker: 'bg-butter text-green-deep' },
  { card: 'bg-butter text-green-deep', small: 'text-green-deep', sticker: 'bg-chili text-cream' },
  { card: 'bg-green-deep text-cream', small: 'text-sage', sticker: 'bg-cream text-green-deep' },
  { card: 'bg-chili text-butter', small: 'text-cream', sticker: 'bg-butter text-green-deep' },
];

export function Signatures() {
  const items = featured.filter((m) => m.image);
  return (
    <section aria-labelledby="sig-title" className="overflow-hidden bg-paper py-24 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <h2 id="sig-title" className="text-[clamp(3.4rem,9vw,8rem)] leading-[0.84] text-green-deep">
          Straight off the <em className="text-chili">menu card</em>
        </h2>
        <Link href="/menu" className="inline-flex min-h-11 items-center font-display text-xl uppercase tracking-wide text-green underline decoration-2 underline-offset-8">
          Whole menu
        </Link>
      </div>
      <ul className="no-scrollbar mt-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 pt-16 sm:px-6 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
        {items.map((m, i) => {
          const s = skins[i % skins.length];
          const cut = cutoutOf(m.image!);
          return (
            <li key={m.id} className="w-[76vw] shrink-0 snap-center sm:w-[21rem]">
              <TiltCard>
                <article className={`group relative flex aspect-[3/4] flex-col justify-between p-5 ${s.card}`}>
                  <p className={`flex justify-between text-[0.7rem] font-bold uppercase tracking-[0.16em] ${s.small}`}>
                    <span>{categoryName(m.category).replace(/^Vegan /, '')}</span>
                    <span>No. {String(i + 1).padStart(2, '0')}</span>
                  </p>
                  <Image
                    src={cut.src}
                    alt={cut.alt}
                    width={cut.width}
                    height={cut.height}
                    sizes="(min-width: 640px) 24rem, 80vw"
                    className="pointer-events-none absolute left-1/2 top-[42%] max-h-[62%] w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_18px_14px_rgba(20,26,14,0.35)] transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-110"
                  />
                  <span className={`sticker absolute right-4 top-12 w-[4.5rem] text-2xl ${s.sticker}`}>{formatPrice(m.price)}</span>
                  <h3 className="text-[2.6rem] leading-[0.86]">
                    <Link href={`/menu/${m.id}`} className="after:absolute after:inset-0">
                      {m.name}
                    </Link>
                  </h3>
                </article>
              </TiltCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
