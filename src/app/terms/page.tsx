import Link from 'next/link';
import { LegalContact, LegalPage, Pending } from '@/components/legal/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Terms & Conditions',
  description: `Terms for using the ${site.name} website and ordering through Zomato, WhatsApp and phone.`,
  path: '/terms',
});

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms & Conditions"
      intro={<p>These terms apply when you use this website or order from {site.name}. By using the site you agree to them.</p>}
      sections={[
        {
          id: 'use',
          title: 'Using this website',
          body: <p>Use the site for lawful, personal purposes. Don&apos;t try to disrupt it, scrape it at scale, or submit spam or harmful content through its forms.</p>,
        },
        {
          id: 'ordering',
          title: 'Ordering',
          body: (
            <>
              <p>This website does not take orders or payments itself. You can order:</p>
              <ul>
                <li><strong>On Zomato</strong> — Zomato&apos;s terms, prices, charges and policies apply to those orders.</li>
                <li><strong>On WhatsApp or by phone</strong> — the order list you send from this site is a request. An order is accepted only when our team confirms it, with the final total, in the chat or call.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'payments',
          title: 'Payments',
          body: <p>Payment methods for WhatsApp and phone orders: <Pending>accepted payment methods and when payment is due</Pending>. Please never share card numbers, CVVs or OTPs over chat.</p>,
        },
        {
          id: 'prices',
          title: 'Prices',
          body: (
            <p>
              Prices on this site are in Indian Rupees and match our printed menu at the time of publishing. Prices can change, and Zomato may show different prices or add its own charges. Taxes and delivery charges: <Pending>whether menu prices include GST, and any packaging or delivery charges</Pending>. The total confirmed with you when you order is the price you pay.
            </p>
          ),
        },
        {
          id: 'availability',
          title: 'Availability',
          body: <p>Dishes depend on ingredients and kitchen capacity. Seasonal items (such as mango) and pre-order bakes are available only at certain times; we&apos;ll tell you if something you ask for isn&apos;t available.</p>,
        },
        {
          id: 'delivery',
          title: 'Delivery',
          body: <p>See our <Link href="/delivery-policy">delivery policy</Link>.</p>,
        },
        {
          id: 'cancellation',
          title: 'Cancellations and refunds',
          body: <p>See our <Link href="/refund-cancellation">refund &amp; cancellation policy</Link>.</p>,
        },
        {
          id: 'dietary',
          title: 'Dietary and allergen information',
          body: (
            <p>
              Our dishes are plant-based and dairy-free. Allergen details are shared to help you choose, but we cannot guarantee any dish is free from a particular allergen. If you have an allergy, contact us before ordering. See <Link href="/allergen-information">allergen information</Link>.
            </p>
          ),
        },
        {
          id: 'promotions',
          title: 'Promotions',
          body: <p>We are not running any promotions on this website at the moment. Any future offer will state its own terms, which apply alongside these.</p>,
        },
        {
          id: 'ip',
          title: 'Intellectual property',
          body: <p>The {site.name} name, logo, photographs, menu and text on this site belong to {site.name} and may not be reused without permission.</p>,
        },
        {
          id: 'liability',
          title: 'Liability',
          body: (
            <p>
              We work to keep this site accurate and available but can&apos;t guarantee it will always be error-free or online. To the extent permitted by law, we aren&apos;t liable for indirect losses arising from use of the site. Nothing in these terms limits rights you have under the Consumer Protection Act, 2019, or other applicable law.
            </p>
          ),
        },
        {
          id: 'law',
          title: 'Governing law',
          body: <p>These terms are governed by the laws of India. Jurisdiction: <Pending>courts with jurisdiction, e.g. Vadodara, Gujarat</Pending>.</p>,
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
