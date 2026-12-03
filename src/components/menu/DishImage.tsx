import Image from 'next/image';
import type { MenuItem } from '@/content/menu';
import { categoryName } from '@/content/menu';
import { cutoutOf } from '@/content/images';

// Real photo when the restaurant has one; otherwise a typographic tile in the
// style of the printed menu. Never stock photography.
export function DishImage({ item, sizes, className = '', preload = false }: { item: MenuItem; sizes: string; className?: string; preload?: boolean }) {
  if (item.image) {
    const cut = cutoutOf(item.image);
    return (
      <div className={`relative overflow-hidden bg-sage ${className}`}>
        <Image
          src={cut.src}
          alt={cut.alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-contain p-[7%] drop-shadow-[0_14px_10px_rgba(20,26,14,0.3)] transition-transform duration-700 ease-out-expo group-hover:-rotate-3 group-hover:scale-110"
        />
      </div>
    );
  }
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-green-deep p-6 text-center text-cream ${className}`} role="img" aria-label={`${item.name} — photo coming soon`}>
      <div aria-hidden className="absolute inset-3 border border-cream/25 outline outline-1 outline-offset-4 outline-cream/15" />
      <div aria-hidden>
        <p className="eyebrow text-[0.62rem] text-sage">{categoryName(item.category)}</p>
        <p className="mt-3 script text-3xl leading-tight">{item.name}</p>
        <p className="mt-3 text-[0.65rem] uppercase tracking-[0.3em] text-cream/50">The Dairy-Free Kitchen</p>
      </div>
    </div>
  );
}
