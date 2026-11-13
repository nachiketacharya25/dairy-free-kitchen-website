import Link from 'next/link';
import { Logo } from './Logo';
import { legalNav, mainNav } from './nav';
import { LeafSprig } from '@/components/motion/LeafSprig';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { whatsappUrl } from '@/lib/whatsapp';
import { directionsUrl, fullAddress, site, telUrl } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();
  const heading = 'eyebrow mb-5 text-sage';
  const link = 'text-cream/80 transition-colors hover:text-cream';

  return (
    <footer className="relative overflow-hidden bg-green-deep pb-28 text-cream md:pb-0">
      <LeafSprig className="pointer-events-none absolute -right-10 top-10 hidden w-96 text-cream/10 lg:block" />
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="light" size={52} />
            <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-cream/90">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className={heading}>Explore</h2>
            <ul className="space-y-3">
              <li><Link href="/" className={link}>Home</Link></li>
              {mainNav.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
              <li><Link href="/order" className={link}>Order</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className={heading}>Visit &amp; contact</h2>
            <address className="space-y-3 not-italic text-cream/80">
              <TrackedLink event="directions_click" params={{ source: 'footer' }} href={directionsUrl} className={`block ${link}`}>
                {fullAddress}
              </TrackedLink>
              <TrackedLink event="phone_click" params={{ source: 'footer' }} href={telUrl} className={`block ${link}`}>
                {site.phoneDisplay}
              </TrackedLink>
              {site.email && <a href={`mailto:${site.email}`} className={`block ${link}`}>{site.email}</a>}
            </address>
            <div className="mt-6 flex gap-3">
              <TrackedLink event="whatsapp_click" params={{ source: 'footer' }} href={whatsappUrl()} aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10">
                <WhatsAppIcon className="size-5" />
              </TrackedLink>
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.links.instagramHandle} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10">
                <InstagramIcon className="size-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Legal" className="md:col-span-3">
            <h2 className={heading}>Policies</h2>
            <ul className="grid grid-cols-1 gap-3 text-sm">
              {legalNav.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/15 py-8 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>FSSAI License No. {site.fssai}</p>
        </div>
      </div>
    </footer>
  );
}
