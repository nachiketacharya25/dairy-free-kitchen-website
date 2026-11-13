import { Clock, MapPin, Phone } from 'lucide-react';
import { CopyAddress } from '@/components/contact/CopyAddress';
import { MapEmbed } from '@/components/contact/MapEmbed';
import { Reveal } from '@/components/motion/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WhatsAppIcon } from '@/components/ui/icons';
import { btn } from '@/components/ui/styles';
import { whatsappUrl } from '@/lib/whatsapp';
import { directionsUrl, fullAddress, site, telUrl } from '@/content/site';

export function Hours() {
  if (!site.hours) {
    return <p>Opening hours are being confirmed. Call or WhatsApp to check before you visit.</p>;
  }
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
      {site.hours.map((h) => (
        <div key={h.days} className="contents">
          <dt>{h.days}</dt>
          <dd className="tabular-nums">{h.opens} – {h.closes}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LocationBlock({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const H = headingLevel;
  return (
    <section aria-labelledby="visit-title" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <Reveal className="lg:col-span-5">
          <p data-reveal className="eyebrow text-green-soft">Find us</p>
          <H data-reveal id="visit-title" className="mt-3 text-5xl text-green-deep sm:text-6xl">
            Fatehgunj, Vadodara
          </H>
          <div data-reveal className="mt-8 space-y-6 text-ink/85">
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-green" aria-hidden />
              <div>
                <address className="not-italic leading-relaxed select-all">{fullAddress}</address>
                <CopyAddress className="mt-3" />
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-green" aria-hidden />
              <TrackedLink event="phone_click" params={{ source: 'location' }} href={telUrl} className="font-medium underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </TrackedLink>
            </div>
            <div className="flex gap-4 text-sm text-muted">
              <Clock className="mt-0.5 size-5 shrink-0 text-green" aria-hidden />
              <Hours />
            </div>
          </div>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <TrackedLink event="directions_click" params={{ source: 'location' }} href={directionsUrl} className={btn.primary}>
              Get directions
            </TrackedLink>
            <TrackedLink event="phone_click" params={{ source: 'location' }} href={telUrl} className={btn.secondary}>
              Call
            </TrackedLink>
            <TrackedLink event="whatsapp_click" params={{ source: 'location' }} href={whatsappUrl()} className={btn.secondary}>
              <WhatsAppIcon className="size-4" /> WhatsApp
            </TrackedLink>
          </div>
        </Reveal>
        <div className="menu-frame aspect-[4/3] p-2 lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
          <MapEmbed className="rounded-sm" />
        </div>
      </div>
    </section>
  );
}
