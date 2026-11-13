import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyAddress } from '@/components/contact/CopyAddress';
import { MapEmbed } from '@/components/contact/MapEmbed';
import { Hours } from '@/components/home/LocationBlock';
import { PageHeader } from '@/components/ui/PageHeader';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { btn } from '@/components/ui/styles';
import { contactConfigured } from '@/lib/contact';
import { pageMeta } from '@/lib/seo';
import { whatsappUrl } from '@/lib/whatsapp';
import { directionsUrl, fullAddress, site, telUrl } from '@/content/site';

export const metadata = pageMeta({
  title: 'Contact & Directions — Fatehgunj, Vadodara',
  description: `Call, WhatsApp or visit ${site.name} at ${fullAddress}. Phone ${site.phoneDisplay}.`,
  path: '/contact',
});

export default function ContactPage() {
  const formOn = contactConfigured();
  const row = 'flex gap-4 border-t border-line py-5';
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Say hello, <em>or come by.</em></>}>
        <p>The quickest way to reach us is WhatsApp or a call.</p>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex flex-wrap gap-3">
            <TrackedLink event="whatsapp_click" params={{ source: 'contact' }} href={whatsappUrl(`Hi ${site.name}, I have a question.`)} className={btn.primary}>
              <WhatsAppIcon className="size-4" /> WhatsApp us
            </TrackedLink>
            <TrackedLink event="phone_click" params={{ source: 'contact' }} href={telUrl} className={btn.secondary}>
              <Phone className="size-4" aria-hidden /> Call
            </TrackedLink>
          </div>

          <dl className="mt-10 border-b border-line">
            <div className={row}>
              <dt><MapPin className="size-5 text-green" aria-label="Address" /></dt>
              <dd>
                <address className="select-all not-italic leading-relaxed">{fullAddress}</address>
                <div className="mt-3 flex flex-wrap gap-2">
                  <CopyAddress />
                  <TrackedLink event="directions_click" params={{ source: 'contact' }} href={directionsUrl} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium hover:border-green">
                    Get directions
                  </TrackedLink>
                </div>
              </dd>
            </div>
            <div className={row}>
              <dt><Phone className="size-5 text-green" aria-label="Phone" /></dt>
              <dd>
                <TrackedLink event="phone_click" params={{ source: 'contact' }} href={telUrl} className="font-medium underline-offset-4 hover:underline">{site.phoneDisplay}</TrackedLink>
                <span className="block text-sm text-muted">Calls and WhatsApp</span>
              </dd>
            </div>
            {site.email && (
              <div className={row}>
                <dt><Mail className="size-5 text-green" aria-label="Email" /></dt>
                <dd><a href={`mailto:${site.email}`} className="font-medium underline-offset-4 hover:underline">{site.email}</a></dd>
              </div>
            )}
            <div className={row}>
              <dt><InstagramIcon className="size-5 text-green" /><span className="sr-only">Instagram</span></dt>
              <dd>
                <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="font-medium underline-offset-4 hover:underline">
                  {site.links.instagramHandle}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className={row}>
              <dt><Clock className="size-5 text-green" aria-label="Opening hours" /></dt>
              <dd className="text-sm text-muted"><Hours /></dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-4xl text-green-deep">Send a message</h2>
          <p className="mt-2 mb-8 text-muted">Feedback, a question about a dish, or anything that isn&apos;t an order.</p>
          {formOn ? (
            <ContactForm />
          ) : (
            <div className="rounded-3xl border border-line bg-cream p-8">
              <p className="font-display text-2xl text-green-deep">Message us on WhatsApp</p>
              <p className="mt-2 text-muted">Our online form isn&apos;t switched on yet. WhatsApp reaches the same team.</p>
              <TrackedLink event="whatsapp_click" params={{ source: 'contact_fallback' }} href={whatsappUrl(`Hi ${site.name}, I have a question.`)} className={`${btn.primary} mt-6`}>
                <WhatsAppIcon className="size-4" /> Open WhatsApp
              </TrackedLink>
            </div>
          )}
        </div>
      </div>

      <section aria-label="Map" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10">
        <div className="menu-frame aspect-[4/3] p-2 sm:aspect-[21/9]">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
