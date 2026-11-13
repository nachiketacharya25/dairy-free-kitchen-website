import Link from 'next/link';
import { OrderOptions } from '@/components/layout/OrderOptions';
import { PageHeader } from '@/components/ui/PageHeader';
import { Hours } from '@/components/home/LocationBlock';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Order Online — Zomato, WhatsApp or Call',
  description: `Order vegan, dairy-free food from ${site.name}, Fatehgunj, Vadodara, on Zomato, on WhatsApp (${site.phoneDisplay}) or by phone.`,
  path: '/order',
});

const steps = [
  { t: 'Pick your dishes', d: 'Browse the menu and tap “Add to order” to build your list.' },
  { t: 'Send it on WhatsApp', d: 'We pre-fill a message with your items and subtotal. Nothing is charged here.' },
  { t: 'We confirm', d: 'The kitchen replies with availability, any charges, the final total and how to pay.' },
];

export default function OrderPage() {
  return (
    <>
      <PageHeader eyebrow="Order" title={<>Order the way <em>you like.</em></>}>
        <p>Delivery through Zomato, or message the kitchen directly. Online payment on this website is not available yet.</p>
      </PageHeader>
      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-24 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6">
          <OrderOptions />
          <div className="mt-6 text-sm text-muted">
            <Hours />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="text-3xl text-green-deep">Ordering on WhatsApp</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-green/30 font-display text-lg text-green">{i + 1}</span>
                <div>
                  <p className="font-semibold text-green-deep">{s.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            Cancellations, refunds and delivery are covered in our{' '}
            <Link href="/refund-cancellation" className="text-green underline underline-offset-4">refund &amp; cancellation</Link> and{' '}
            <Link href="/delivery-policy" className="text-green underline underline-offset-4">delivery</Link> policies.
          </p>
        </div>
      </div>
    </>
  );
}
