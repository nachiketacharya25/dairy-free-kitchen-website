import Link from 'next/link';
import { FileText, Info } from 'lucide-react';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { PageHeader } from '@/components/ui/PageHeader';
import { menuJsonLd, serializeJsonLd } from '@/lib/jsonld';
import { pageMeta } from '@/lib/seo';
import { printedMenu } from '@/content/images';

export const metadata = pageMeta({
  title: 'Menu — Vegan Pasta, Wraps & Desserts in Vadodara',
  description:
    'The full Dairy-Free Kitchen menu with prices: artisan vegan pasta, tofu wraps and kathi rolls, appetisers, dairy-free desserts, frappes and coolers. Fatehgunj, Vadodara.',
  path: '/menu',
});

export default function MenuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(menuJsonLd()) }} />
      <PageHeader eyebrow="The menu" title={<>Everything we cook, <em>no dairy.</em></>}>
        <p className="hidden sm:block">Prices in ₹, as on our printed menu. Add dishes to your list and send it to us on WhatsApp, or order through Zomato.</p>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10">
        <div className="mb-2 flex flex-col gap-1 rounded-2xl bg-cream px-4 py-3 text-sm text-ink/80 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
          <p className="flex gap-3">
            <Info className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
            <span>
              Allergy? Please call before ordering.{' '}
              <Link href="/allergen-information" className="font-medium text-green underline underline-offset-4">Allergen information</Link>
            </span>
          </p>
          <a href={printedMenu.src} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-medium text-green">
            <FileText className="size-4" aria-hidden /> View printed menu<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <MenuBrowser />
      </div>
    </>
  );
}
