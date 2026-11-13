import Link from 'next/link';
import { DishImage } from './DishImage';
import { AddToOrder } from './AddToOrder';
import { TiltCard } from '@/components/motion/TiltCard';
import { dietaryLabels, formatPrice, type MenuItem } from '@/content/menu';

export function StatusBadges({ item }: { item: MenuItem }) {
  const badges = [
    !item.available && 'Unavailable',
    item.preorder && 'Pre-order',
    item.seasonal && 'Seasonal',
  ].filter(Boolean) as string[];
  if (!badges.length) return null;
  return (
    <div className="absolute left-3 top-3 z-20 flex gap-1.5">
      {badges.map((b) => (
        <span key={b} className="rounded-full bg-paper/90 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-green-deep backdrop-blur">
          {b}
        </span>
      ))}
    </div>
  );
}

export function DishCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  const tags = item.dietaryTags.filter((t) => t !== 'vegan' && t !== 'dairy-free');
  return (
    <TiltCard className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-paper shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(27,48,37,0.45)]">
        <div className="relative">
          <StatusBadges item={item} />
          <DishImage item={item} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 90vw" className={`aspect-[4/3.4] ${!item.available ? 'grayscale' : ''}`} preload={priority} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl leading-tight text-green-deep">
              <Link href={`/menu/${item.id}`} className="after:absolute after:inset-0 after:z-0 after:rounded-[1.25rem] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-chili">
                {item.name}
              </Link>
            </h3>
            <p className={`shrink-0 tabular-nums ${item.price === null ? 'text-xs text-muted' : 'font-semibold text-ink'}`}>{formatPrice(item.price)}</p>
          </div>
          {item.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{item.description}</p>}
          {tags.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Dietary notes">
              {tags.map((t) => (
                <li key={t} className="rounded-full bg-cream px-2.5 py-1 text-[0.7rem] font-medium text-green-deep">{dietaryLabels[t]}</li>
              ))}
            </ul>
          )}
          <div className="relative z-10 mt-auto pt-5">
            <AddToOrder item={item} />
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
