'use client';
import type { AnchorHTMLAttributes } from 'react';
import { track, type AnalyticsEvent } from '@/lib/analytics';

// External/action links (tel:, wa.me, maps, Zomato) that report a consented analytics event.
export function TrackedLink({
  event,
  params,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: AnalyticsEvent; params?: Record<string, string> }) {
  const external = props.href?.startsWith('http');
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
      onClick={(e) => {
        track(event, params);
        props.onClick?.(e);
      }}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
