'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { useCart } from './CartProvider';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { enquiryMessage, whatsappUrl } from '@/lib/whatsapp';
import type { MenuItem } from '@/content/menu';

// Add-to-order for priced, available items; WhatsApp enquiry for pre-order / seasonal
// items without a published price; a clear disabled state when unavailable.
export function AddToOrder({ item, size = 'sm' }: { item: MenuItem; size?: 'sm' | 'lg' }) {
  const { add } = useCart();
  const [variant, setVariant] = useState(item.variants?.[0]);
  const [added, setAdded] = useState(false);
  const h = size === 'lg' ? 'min-h-12 px-6 text-base' : 'min-h-11 px-4 text-sm';

  if (!item.available) {
    return (
      <button type="button" disabled className={`${h} inline-flex cursor-not-allowed items-center rounded-full border border-line font-medium text-muted`}>
        Currently unavailable
      </button>
    );
  }

  if (item.price === null) {
    return (
      <TrackedLink
        event="whatsapp_click"
        params={{ source: 'item_enquiry', item_id: item.id }}
        href={whatsappUrl(enquiryMessage(item.name))}
        className={`${h} inline-flex items-center gap-2 rounded-full border border-green/30 font-semibold text-green transition-colors hover:border-green hover:bg-green/5`}
      >
        <MessageCircle className="size-4" aria-hidden /> {item.preorder ? 'Pre-order on WhatsApp' : 'Ask on WhatsApp'}
      </TrackedLink>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {item.variants && (
        <label className="relative">
          <span className="sr-only">Option for {item.name}</span>
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            className={`${h} appearance-none rounded-full border border-line bg-paper pr-8 font-medium text-ink focus:border-green`}
          >
            {item.variants.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted">▾</span>
        </label>
      )}
      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        animate={added ? { scale: [1, 1.08, 1] } : {}}
        onClick={() => {
          add({ id: item.id, name: item.name, price: item.price!, variant });
          setAdded(true);
          setTimeout(() => setAdded(false), 1400);
        }}
        className={`${h} inline-flex items-center gap-2 rounded-full font-semibold transition-colors ${added ? 'bg-green-soft text-cream' : 'bg-green text-cream hover:bg-green-deep'}`}
      >
        {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
        {added ? 'Added' : 'Add to order'}
        <span className="sr-only" aria-live="polite">{added ? `${item.name} added to your order` : ''}</span>
      </motion.button>
    </div>
  );
}
