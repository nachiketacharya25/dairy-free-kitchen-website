import { LegalContact, LegalPage, Pending } from '@/components/legal/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Delivery Policy',
  description: `How delivery works for ${site.name} orders in Vadodara via Zomato and WhatsApp.`,
  path: '/delivery-policy',
});

export default function Delivery() {
  return (
    <LegalPage
      path="/delivery-policy"
      title="Delivery Policy"
      intro={<p>How your food gets from our kitchen in Fatehgunj, Vadodara, to you.</p>}
      sections={[
        {
          id: 'zomato',
          title: 'Zomato delivery',
          body: <p>Zomato orders are delivered by Zomato. Delivery areas, times, charges and tracking are shown in the Zomato app.</p>,
        },
        {
          id: 'direct',
          title: 'WhatsApp and phone orders',
          body: (
            <ul>
              <li>Delivery availability for direct orders: <Pending>whether delivery is offered for WhatsApp/phone orders, and how</Pending>.</li>
              <li>Delivery area: <Pending>areas served</Pending>.</li>
              <li>Charges: <Pending>delivery charges, if any</Pending>.</li>
              <li>Pickup from the kitchen: <Pending>whether pickup is available</Pending>.</li>
            </ul>
          ),
        },
        {
          id: 'times',
          title: 'Timing',
          body: <p>Times given when we confirm your order are estimates. Pre-order items are ready on the date agreed in chat. Opening hours: <Pending>opening hours</Pending>.</p>,
        },
        {
          id: 'address',
          title: 'Your address',
          body: <p>Please share a complete address and a reachable phone number. If an address is incomplete or outside the area we serve, we&apos;ll contact you before dispatch.</p>,
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
