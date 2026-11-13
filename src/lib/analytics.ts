import { analyticsId, readConsent } from './consent';

export type AnalyticsEvent =
  | 'menu_view'
  | 'item_view'
  | 'order_click'
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'add_to_cart';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// No-op unless analytics is configured AND the visitor opted in.
// Never pass names, phone numbers or messages as params.
export function track(event: AnalyticsEvent, params: Record<string, string | number> = {}) {
  if (!analyticsId || !readConsent()?.analytics || typeof window.gtag !== 'function') return;
  window.gtag('event', event, params);
}
