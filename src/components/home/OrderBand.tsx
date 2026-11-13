import { OrderOptions } from '@/components/layout/OrderOptions';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { LeafSprig } from '@/components/motion/LeafSprig';

export function OrderBand() {
  return (
    <section aria-labelledby="order-band-title" className="relative overflow-hidden bg-green-deep py-24 text-cream lg:py-32">
      <LeafSprig flip className="pointer-events-none absolute -right-6 bottom-6 w-72 text-cream/15" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-10">
        <div>
          <p className="eyebrow text-sage">Order</p>
          <SplitHeading id="order-band-title" className="mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.98]">
            Hungry? We&apos;re a tap away.
          </SplitHeading>
          <p className="mt-6 max-w-md text-cream/75">
            Get delivery through Zomato, or send your order straight to the kitchen on WhatsApp. Build a list from the menu and we&apos;ll pre-fill the message for you.
          </p>
        </div>
        <OrderOptions tone="dark" />
      </div>
    </section>
  );
}
