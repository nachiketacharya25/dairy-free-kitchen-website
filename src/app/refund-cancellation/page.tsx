import { LegalContact, LegalPage, Pending } from '@/components/legal/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Refund & Cancellation Policy',
  description: `How cancellations, refunds and order issues work for ${site.name} orders on Zomato, WhatsApp and phone.`,
  path: '/refund-cancellation',
});

export default function Refunds() {
  return (
    <LegalPage
      path="/refund-cancellation"
      title="Refund & Cancellation"
      intro={<p>Direct online payment isn&apos;t available on this website, so how a refund works depends on where you ordered.</p>}
      sections={[
        {
          id: 'zomato',
          title: 'Orders placed on Zomato',
          body: <p>Cancellations, refunds and order issues for Zomato orders are handled through the Zomato app under Zomato&apos;s policies. Raise the issue in the app; we&apos;ll work with Zomato to resolve it.</p>,
        },
        {
          id: 'cancel',
          title: 'Cancelling a WhatsApp or phone order',
          body: (
            <ul>
              <li>Regular orders: <Pending>until when an order can be cancelled (e.g. before preparation starts) and whether any charge applies</Pending>.</li>
              <li>Pre-orders (cakes, loaves, cheesecakes, bakes): <Pending>cancellation notice required and treatment of any advance paid</Pending>.</li>
              <li>We may cancel an order if an item is unavailable; anything you paid for it will be refunded in full.</li>
            </ul>
          ),
        },
        {
          id: 'issues',
          title: 'Missing, incorrect or problem items',
          body: (
            <p>
              Tell us on WhatsApp ({site.phoneDisplay}) as soon as possible — ideally within <Pending>reporting window</Pending> of delivery — with your order details and a photo. Depending on the issue we&apos;ll offer a replacement, a refund for the affected item, or another fair remedy.
            </p>
          ),
        },
        {
          id: 'payments',
          title: 'Failed and duplicate payments',
          body: (
            <ul>
              <li>Failed payments: if money left your account but the payment failed, it is normally reversed by your bank or payment app. Send us the transaction reference and we&apos;ll help trace it. <Pending>payment methods and how failed payments are handled</Pending>.</li>
              <li>Duplicate payments: if you&apos;re charged twice for one order, the extra amount will be refunded in full once confirmed.</li>
            </ul>
          ),
        },
        {
          id: 'process',
          title: 'Refund process and timeline',
          body: <p>Approved refunds go back to the original payment method. Timeline: <Pending>number of working days to initiate and complete a refund</Pending>.</p>,
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
