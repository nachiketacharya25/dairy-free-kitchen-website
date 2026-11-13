'use client';
import { ArrowUpRight, Bike, Phone, ShoppingBag } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WhatsAppIcon } from '@/components/ui/icons';
import { useCart } from '@/components/menu/CartProvider';
import { orderMessage, whatsappUrl } from '@/lib/whatsapp';
import { site, telUrl } from '@/content/site';

// Every confirmed ordering channel, in one place. Add a channel by enabling it in site.ordering.
export function OrderOptions({ onPick, tone = 'light' }: { onPick?: () => void; tone?: 'light' | 'dark' }) {
  const { lines, count, setOpen } = useCart();
  const row =
    tone === 'dark'
      ? 'border-cream/15 hover:bg-cream/5 text-cream'
      : 'border-line hover:border-green/40 hover:bg-cream/60 text-ink';
  const sub = tone === 'dark' ? 'text-cream/70' : 'text-muted';
  const cls = `group flex min-h-16 w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors ${row}`;

  return (
    <ul className="space-y-3">
      {site.ordering.zomato && (
        <li>
          <TrackedLink event="order_click" params={{ channel: 'zomato' }} href={site.links.zomato} onClick={onPick} className={cls}>
            <span className="grid size-10 place-items-center rounded-full bg-chili text-white" aria-hidden>
              <Bike className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">Order on Zomato</span>
              <span className={`block text-sm ${sub}`}>Delivery through the Zomato app</span>
            </span>
            <ArrowUpRight className="size-5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </TrackedLink>
        </li>
      )}
      {site.ordering.whatsapp && (
        <li>
          <TrackedLink event="whatsapp_click" params={{ source: 'order_options' }} href={whatsappUrl(orderMessage(lines))} onClick={onPick} className={cls}>
            <span className="grid size-10 place-items-center rounded-full bg-[#1f9d55] text-white" aria-hidden>
              <WhatsAppIcon className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{count > 0 ? `Send your ${count}-item order on WhatsApp` : 'Order on WhatsApp'}</span>
              <span className={`block text-sm ${sub}`}>{site.phoneDisplay} · we confirm the total in chat</span>
            </span>
            <ArrowUpRight className="size-5 opacity-60" aria-hidden />
          </TrackedLink>
        </li>
      )}
      {site.ordering.phone && (
        <li>
          <TrackedLink event="phone_click" params={{ source: 'order_options' }} href={telUrl} onClick={onPick} className={cls}>
            <span className="grid size-10 place-items-center rounded-full bg-green text-cream" aria-hidden>
              <Phone className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">Call to order</span>
              <span className={`block text-sm ${sub}`}>{site.phoneDisplay}</span>
            </span>
          </TrackedLink>
        </li>
      )}
      {count > 0 && (
        <li>
          <button
            type="button"
            onClick={() => {
              onPick?.();
              setOpen(true);
            }}
            className={cls}
          >
            <span className="grid size-10 place-items-center rounded-full bg-sage text-green-deep" aria-hidden>
              <ShoppingBag className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">Review your order</span>
              <span className={`block text-sm ${sub}`}>{count} {count === 1 ? 'item' : 'items'} in your list</span>
            </span>
          </button>
        </li>
      )}
    </ul>
  );
}
