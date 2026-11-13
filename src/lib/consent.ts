// Cookie consent, stored in a first-party cookie so it survives reloads.
// "necessary" is always true; optional categories default to false.

export type Consent = { analytics: boolean; marketing: boolean };

export const CONSENT_COOKIE = 'dfk_consent';
export const CONSENT_EVENT = 'dfk:consent';

export const analyticsId = process.env.NEXT_PUBLIC_GA_ID ?? '';
// Only ask for consent when something optional is actually configured.
export const consentRequired = analyticsId !== '';

export function readConsent(): Consent | null {
  if (typeof document === 'undefined') return null;
  const raw = document.cookie.split('; ').find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (!raw) return null;
  try {
    const v = JSON.parse(decodeURIComponent(raw.split('=')[1]));
    return { analytics: v.analytics === true, marketing: v.marketing === true };
  } catch {
    return null;
  }
}

export function writeConsent(c: Consent) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(c))}; Path=/; Max-Age=${60 * 60 * 24 * 180}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}
