import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { AddToOrder } from '@/components/menu/AddToOrder';
import { DishCard, StatusBadges } from '@/components/menu/DishCard';
import { DishImage } from '@/components/menu/DishImage';
import { TrackView } from '@/components/menu/TrackView';
import { TiltCard } from '@/components/motion/TiltCard';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { breadcrumbJsonLd, menuItemJsonLd, serializeJsonLd } from '@/lib/jsonld';
import { pageMeta } from '@/lib/seo';
import { categoryName, dietaryLabels, formatPrice, getItem, menu } from '@/content/menu';
import { site, telUrl } from '@/content/site';

export const dynamicParams = false;
export const generateStaticParams = () => menu.map((m) => ({ id: m.id }));

export async function generateMetadata({ params }: PageProps<'/menu/[id]'>) {
  const item = getItem((await params).id);
  if (!item) return {};
  const price = item.price === null ? '' : ` ₹${item.price}.`;
  return pageMeta({
    title: `${item.name} — ${categoryName(item.category)}`,
    description: `${item.description ?? `${item.name} from ${site.name}.`}${price} Vegan and dairy-free, from ${site.name} in Fatehgunj, Vadodara.`,
    path: `/menu/${item.id}`,
    image: item.image?.src,
  });
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold text-green-deep">{label}</dt>
      <dd className="text-sm leading-relaxed text-ink/80">{children}</dd>
    </div>
  );
}

const unknown = <span className="text-muted">Not yet confirmed — please ask us.</span>;

export default async function MenuItemPage({ params }: PageProps<'/menu/[id]'>) {
  const item = getItem((await params).id);
  if (!item) notFound();
  const related = menu.filter((m) => m.category === item.category && m.id !== item.id).slice(0, 3);

  return (
    <article className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      <TrackView event="item_view" params={{ item_id: item.id }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            menuItemJsonLd(item),
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Menu', path: '/menu' },
              { name: item.name, path: `/menu/${item.id}` },
            ]),
          ]),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/menu" className="inline-flex min-h-11 items-center gap-2 font-medium text-green">
          <ArrowLeft className="size-4" aria-hidden /> Back to the menu
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <TiltCard>
            <div className="group relative isolate overflow-hidden border-2 border-green-deep bg-sage">
              <StatusBadges item={item} />
              {item.image && (
                <p aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 text-center font-display text-[clamp(5rem,15vw,12rem)] leading-[0.8] text-cream/70">
                  {item.name.split(' ').slice(-1)[0]}
                </p>
              )}
              <DishImage item={item} preload sizes="(min-width: 1024px) 48vw, 100vw" className={`z-10 aspect-[4/3.6] ${item.image ? '!bg-transparent' : ''}`} />
              {item.price !== null && <span className="sticker absolute bottom-4 right-4 z-20 w-24 bg-chili text-3xl text-cream">{formatPrice(item.price)}</span>}
            </div>
          </TiltCard>
        </div>

        <div className="lg:col-span-6">
          <p className="eyebrow text-green-soft">{categoryName(item.category)}</p>
          <h1 className="mt-3 text-[clamp(3rem,7vw,6rem)] leading-[0.86] text-green-deep">{item.name}</h1>
          <p className={`mt-4 tabular-nums ${item.price === null ? 'text-muted' : 'font-display text-4xl text-ink'}`}>{formatPrice(item.price)}</p>
          {item.description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{item.description}</p>}

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Dietary notes">
            {item.dietaryTags.map((t) => (
              <li key={t} className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-green-deep">{dietaryLabels[t]}</li>
            ))}
          </ul>

          <div className="mt-8">
            <AddToOrder item={item} size="lg" />
            {site.ordering.zomato && item.price !== null && (
              <p className="mt-4 text-sm text-muted">
                Prefer delivery?{' '}
                <TrackedLink event="order_click" params={{ channel: 'zomato', item_id: item.id }} href={site.links.zomato} className="font-medium text-green underline underline-offset-4">
                  Order on Zomato
                </TrackedLink>
              </p>
            )}
          </div>

          <dl className="mt-10">
            {item.variants && <Detail label="Choose from">{item.variants.join(' · ')}</Detail>}
            {item.sizes && <Detail label="Sizes">{item.sizes.join(' · ')} — price on request</Detail>}
            {item.customizations && <Detail label="Customisation">{item.customizations.join(' · ')}</Detail>}
            <Detail label="Ingredients">
              {item.ingredients ? (
                <>
                  {item.ingredients.join(', ')}
                  <span className="block text-xs text-muted">Key ingredients as described by the kitchen; not a complete list.</span>
                </>
              ) : (
                unknown
              )}
            </Detail>
            <Detail label="Allergens">
              {item.allergens ? (
                <>
                  Contains: {item.allergens.join(', ')}
                  <span className="block text-xs text-muted">Other allergens may be present. Please ask before ordering.</span>
                </>
              ) : (
                unknown
              )}
            </Detail>
            <Detail label="Cross-contact">{item.crossContact ?? unknown}</Detail>
          </dl>

          <p className="mt-6 flex gap-3 rounded-2xl bg-cream p-4 text-sm text-ink/80">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-chili" aria-hidden />
            <span>
              Have an allergy?{' '}
              <TrackedLink event="phone_click" params={{ source: 'item_allergen' }} href={telUrl} className="font-medium text-green underline underline-offset-4">
                Call {site.phoneDisplay}
              </TrackedLink>{' '}
              before ordering. <Link href="/allergen-information" className="underline underline-offset-4">How we handle allergens</Link>
            </span>
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-24">
          <h2 id="related-title" className="text-4xl text-green-deep">More {categoryName(item.category).replace(/^Vegan /, '').toLowerCase()}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((m) => (
              <li key={m.id}><DishCard item={m} /></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
