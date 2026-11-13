'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BookOpen, Home, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { OrderOptions } from './OrderOptions';
import { useCart } from '@/components/menu/CartProvider';
import { directionsUrl, telUrl } from '@/content/site';

// Persistent thumb-reach actions on phones: Home | Menu | Order | Call | Directions.
export function MobileActionBar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [orderOpen, setOrderOpen] = useState(false);
  const item = 'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[0.68rem] font-medium tracking-wide';

  return (
    <>
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="flex">
          <li className="flex flex-1">
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={`${item} text-ink/70 aria-[current=page]:text-green`}>
              <Home className="size-5" aria-hidden /> Home
            </Link>
          </li>
          <li className="flex flex-1">
            <Link href="/menu" aria-current={pathname.startsWith('/menu') ? 'page' : undefined} className={`${item} text-ink/70 aria-[current=page]:text-green`}>
              <BookOpen className="size-5" aria-hidden /> Menu
            </Link>
          </li>
          <li className="flex flex-1 justify-center">
            <button
              type="button"
              onClick={() => setOrderOpen(true)}
              className="relative -mt-5 flex size-16 flex-col items-center justify-center gap-0.5 rounded-full bg-green text-[0.68rem] font-semibold text-cream shadow-[0_12px_28px_-10px_rgba(27,48,37,0.8)] ring-4 ring-paper"
              aria-haspopup="dialog"
            >
              <ShoppingBag className="size-5" aria-hidden /> Order
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-chili px-1 text-[0.65rem] font-bold leading-5 text-white">
                  {count}
                  <span className="sr-only"> items</span>
                </span>
              )}
            </button>
          </li>
          <li className="flex flex-1">
            <TrackedLink event="phone_click" params={{ source: 'mobile_bar' }} href={telUrl} className={`${item} text-ink/70`}>
              <Phone className="size-5" aria-hidden /> Call
            </TrackedLink>
          </li>
          <li className="flex flex-1">
            <TrackedLink event="directions_click" params={{ source: 'mobile_bar' }} href={directionsUrl} className={`${item} text-ink/70`}>
              <MapPin className="size-5" aria-hidden /> Directions
            </TrackedLink>
          </li>
        </ul>
      </nav>

      <Dialog open={orderOpen} onClose={() => setOrderOpen(false)} label="Order options" variant="bottom" className="rounded-t-3xl bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3">
        <div aria-hidden className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
        <h2 className="mb-1 font-display text-3xl text-green-deep">How would you like to order?</h2>
        <p className="mb-5 text-sm text-muted">Pick a channel. Payment happens there, not on this site.</p>
        <OrderOptions onPick={() => setOrderOpen(false)} />
        <button type="button" onClick={() => setOrderOpen(false)} className="mt-4 min-h-11 w-full rounded-full text-sm font-medium text-muted">
          Close
        </button>
      </Dialog>
    </>
  );
}
