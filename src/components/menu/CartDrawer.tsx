'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { lineKey, useCart } from './CartProvider';
import { Dialog } from '@/components/ui/Dialog';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WhatsAppIcon } from '@/components/ui/icons';
import { btn } from '@/components/ui/styles';
import { orderMessage, whatsappUrl } from '@/lib/whatsapp';
import { site, telUrl } from '@/content/site';

export function CartDrawer() {
  const { lines, subtotal, open, setOpen, setQty, clear } = useCart();
  const close = () => setOpen(false);

  return (
    <Dialog open={open} onClose={close} label="Your order" variant="right" className="flex h-full flex-col bg-paper text-ink shadow-2xl">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-3xl text-green-deep">Your order</h2>
        <button type="button" autoFocus onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-green/5" aria-label="Close order">
          <X className="size-5" aria-hidden />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
          <ShoppingBag className="size-10 text-sage" aria-hidden />
          <p className="font-display text-2xl text-green-deep">Nothing here yet.</p>
          <p className="text-sm text-muted">Add dishes from the menu, then send the list to us on WhatsApp.</p>
          <Link href="/menu" onClick={close} className={btn.primary}>
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-6 py-2" aria-label="Items in your order">
            <AnimatePresence initial={false}>
              {lines.map((l) => {
                const key = lineKey(l);
                return (
                  <motion.li
                    key={key}
                    layout
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                    className="flex items-center gap-4 border-b border-line py-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{l.name}</p>
                      {l.variant && <p className="text-sm text-muted">{l.variant}</p>}
                      <p className="text-sm text-muted">₹{l.price} each</p>
                    </div>
                    <div className="flex items-center rounded-full border border-line" role="group" aria-label={`Quantity of ${l.name}`}>
                      <button type="button" onClick={() => setQty(key, l.qty - 1)} className="grid size-10 place-items-center" aria-label={`Remove one ${l.name}`}>
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span className="w-6 text-center tabular-nums" aria-live="polite">{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(key, l.qty + 1)}
                        disabled={l.qty >= 20}
                        className="grid size-10 place-items-center disabled:opacity-40"
                        aria-label={`Add one more ${l.name}`}
                      >
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </div>
                    <p className="w-16 text-right font-medium tabular-nums">₹{l.price * l.qty}</p>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          <div className="space-y-4 border-t border-line bg-cream/60 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted">Subtotal (menu prices)</span>
              <span className="font-display text-3xl text-green-deep tabular-nums">₹{subtotal}</span>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              No payment is taken on this website. Your list opens in WhatsApp; the team confirms availability, any charges and the final total there.
            </p>
            <TrackedLink event="whatsapp_click" params={{ source: 'cart' }} href={whatsappUrl(orderMessage(lines))} className={`${btn.primary} w-full`}>
              <WhatsAppIcon className="size-5" /> Send order on WhatsApp
            </TrackedLink>
            <div className="flex items-center justify-between text-sm">
              <TrackedLink event="phone_click" href={telUrl} className="py-2 font-medium text-green underline-offset-4 hover:underline">
                Or call {site.phoneDisplay}
              </TrackedLink>
              <button type="button" onClick={clear} className="py-2 text-muted underline-offset-4 hover:underline">
                Clear order
              </button>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
