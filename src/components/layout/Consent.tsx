'use client';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { analyticsId, CONSENT_EVENT, consentRequired, readConsent, writeConsent, type Consent } from '@/lib/consent';
import { btn } from '@/components/ui/styles';

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}
// Snapshot must be referentially stable between reads, so compare via the raw cookie string.
let cachedRaw = '';
let cachedValue: Consent | null = null;
function snapshot() {
  const raw = document.cookie;
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = readConsent();
  }
  return cachedValue;
}

export function useConsent() {
  // undefined on the server / first paint, so nothing consent-dependent renders in SSR HTML.
  return useSyncExternalStore(subscribe, snapshot, () => undefined);
}

const NONE: Consent = { analytics: false, marketing: false };
const ALL: Consent = { analytics: true, marketing: true };

function revokeAnalytics() {
  if (!analyticsId) return;
  (window as unknown as Record<string, boolean>)[`ga-disable-${analyticsId}`] = true;
  // Remove Google Analytics cookies set before withdrawal.
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, '')}`]) {
        document.cookie = `${name}=; Path=/; Max-Age=0${domain}`;
      }
    }
  }
}

export function saveConsent(c: Consent) {
  if (!c.analytics) revokeAnalytics();
  writeConsent(c);
}

// GA loads only after an explicit opt-in. Nothing optional is loaded before that.
export function Analytics() {
  const consent = useConsent();
  if (!analyticsId || !consent?.analytics) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;window['ga-disable-${analyticsId}']=false;gtag('js',new Date());gtag('config','${analyticsId}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}

export function ConsentPreferences({ onSaved }: { onSaved?: () => void }) {
  const consent = useConsent();
  const [draft, setDraft] = useState<Consent>(NONE);
  const [saved, setSaved] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- seed the form once stored consent is readable
  useEffect(() => { if (consent) setDraft(consent); }, [consent]);

  const rows: { key: keyof Consent | 'necessary'; title: string; body: string; available: boolean }[] = [
    { key: 'necessary', title: 'Necessary', body: 'Remembers your cookie choice and the dishes in your order list. Always on.', available: true },
    { key: 'analytics', title: 'Analytics', body: analyticsId ? 'Google Analytics: anonymous counts of page views and taps on Menu, Order, Call, WhatsApp and Directions.' : 'Not used on this site at the moment.', available: !!analyticsId },
    { key: 'marketing', title: 'Marketing', body: 'Not used on this site at the moment.', available: false },
  ];

  const save = (c: Consent) => {
    saveConsent(c);
    setDraft(c);
    setSaved(true);
    onSaved?.();
  };

  return (
    <div>
      <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
        {rows.map((r) => {
          const checked = r.key === 'necessary' ? true : draft[r.key];
          const id = `consent-${r.key}`;
          return (
            <li key={r.key} className="flex items-start gap-4 p-5">
              <div className="flex-1">
                <label htmlFor={id} className="font-semibold">{r.title}</label>
                <p id={`${id}-desc`} className="mt-1 text-sm text-muted">{r.body}</p>
              </div>
              <input
                id={id}
                type="checkbox"
                role="switch"
                aria-describedby={`${id}-desc`}
                checked={checked}
                disabled={r.key === 'necessary' || !r.available}
                onChange={(e) => r.key !== 'necessary' && setDraft({ ...draft, [r.key]: e.target.checked })}
                className="mt-1 size-5 accent-green disabled:opacity-50"
              />
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className={btn.primary} onClick={() => save(draft)}>Save preferences</button>
        <button type="button" className={btn.secondary} onClick={() => save(analyticsId ? ALL : NONE)}>Accept all</button>
        <button type="button" className={btn.secondary} onClick={() => save(NONE)}>Reject non-essential</button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-green">{saved ? 'Your choice has been saved.' : ''}</p>
    </div>
  );
}

export function CookieBanner() {
  const consent = useConsent();
  const [managing, setManaging] = useState(false);
  // Only shown when an optional technology is configured and no choice exists yet.
  if (!consentRequired || consent !== null) return null;

  return (
    <section
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-3xl border border-line bg-paper p-5 shadow-[0_24px_60px_-20px_rgba(20,30,25,0.45)] md:bottom-6"
    >
      {managing ? (
        <ConsentPreferences />
      ) : (
        <>
          <h2 className="font-display text-2xl text-green-deep">Cookies, briefly</h2>
          <p className="mt-2 text-sm text-muted">
            We use necessary cookies to run this site. With your permission we&apos;d also use analytics to see which pages help people find us.{' '}
            <Link href="/cookie-policy" className="text-green underline underline-offset-4">Cookie policy</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={btn.primary} onClick={() => saveConsent(ALL)}>Accept all</button>
            <button type="button" className={btn.secondary} onClick={() => saveConsent(NONE)}>Reject non-essential</button>
            <button type="button" className={btn.ghost} onClick={() => setManaging(true)}>Manage preferences</button>
          </div>
        </>
      )}
    </section>
  );
}
