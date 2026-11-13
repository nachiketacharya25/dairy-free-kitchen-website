import Link from 'next/link';
import { LegalContact, LegalPage, Pending } from '@/components/legal/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses and protects personal data, in line with India's Digital Personal Data Protection Act, 2023.`,
  path: '/privacy-policy',
});

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      intro={
        <p>
          We collect as little personal data as we can. This policy explains what we collect through this website and our ordering channels, why, and the rights you have under India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
        </p>
      }
      sections={[
        {
          id: 'who',
          title: 'Who we are',
          body: (
            <>
              <p>{site.name} is the data fiduciary for personal data collected through this website. Contact details are at the end of this policy.</p>
              <p>Grievance officer: {site.legal.grievanceOfficer ?? <Pending>name of the person handling privacy requests</Pending>}, {site.legal.grievanceEmail ?? <Pending>grievance email</Pending>}.</p>
            </>
          ),
        },
        {
          id: 'collect',
          title: 'Information we collect',
          body: (
            <>
              <h3>Contact form</h3>
              <p>If you use the contact form: your name, an email address or phone number, and your message. We don&apos;t ask for anything else.</p>
              <h3>Orders on WhatsApp or by phone</h3>
              <p>
                When you message or call us to order, we receive what you share: typically your name, phone number, order and, for delivery, your address. The “order list” on this website is stored only in your own browser until you choose to send it to us on WhatsApp.
              </p>
              <h3>Orders on Zomato</h3>
              <p>Zomato orders are placed and paid on Zomato. Zomato shares with us the order details needed to prepare it, under Zomato&apos;s own privacy policy.</p>
              <h3>Delivery information</h3>
              <p>Delivery addresses are used only to deliver your order. See the <Link href="/delivery-policy">delivery policy</Link>.</p>
              <h3>Reservations</h3>
              <p>We do not take table reservations through this website, so we collect no reservation data.</p>
              <h3>Payments</h3>
              <p>This website does not take payments and never sees or stores card or bank details.</p>
              <h3>Analytics and cookies</h3>
              <p>
                Analytics run only if you agree to them. When enabled, we use Google Analytics to count page views and taps on buttons such as Menu, Order, Call, WhatsApp and Directions, with IP anonymisation. We never send your name, phone number or messages to analytics. See the <Link href="/cookie-policy">cookie policy</Link>.
              </p>
              <h3>Technical data</h3>
              <p>Our hosting provider automatically processes basic request data (such as IP address and browser type) to deliver and secure the website.</p>
            </>
          ),
        },
        {
          id: 'use',
          title: 'How we use it',
          body: (
            <ul>
              <li>To reply to your messages and questions.</li>
              <li>To take, prepare, confirm and deliver your orders.</li>
              <li>To handle problems with an order, refunds and complaints.</li>
              <li>With your consent only: to understand, in aggregate, how the website is used.</li>
              <li>To keep the website secure and prevent spam and abuse.</li>
            </ul>
          ),
        },
        {
          id: 'basis',
          title: 'Consent and legitimate uses',
          body: (
            <p>
              We process personal data either with your consent (for example, analytics cookies) or for a legitimate use permitted by the DPDP Act, such as using details you voluntarily give us for the purpose you gave them (for example, your address for delivering an order). You can withdraw consent at any time on the <Link href="/cookie-settings">cookie settings</Link> page or by contacting us; withdrawal doesn&apos;t affect processing done before it.
            </p>
          ),
        },
        {
          id: 'sharing',
          title: 'Third-party services',
          body: (
            <>
              <p>We don&apos;t sell personal data. We use these services, each under its own terms and privacy policy:</p>
              <ul>
                <li>Zomato — online ordering and delivery.</li>
                <li>WhatsApp (Meta) — messaging and orders.</li>
                <li>Google Analytics — only with your consent.</li>
                <li>Google Maps — only if you choose to load the map.</li>
                <li>Email delivery for the contact form: {process.env.RESEND_API_KEY ? 'Resend' : <Pending>email provider, if the contact form is enabled</Pending>}.</li>
                <li>Website hosting: <Pending>hosting provider</Pending>.</li>
              </ul>
              <p>We may disclose data where required by law.</p>
            </>
          ),
        },
        {
          id: 'retention',
          title: 'How long we keep it',
          body: (
            <p>
              We keep personal data only as long as needed for the purpose it was collected, then delete it. Contact form messages: <Pending>retention period</Pending>. Order records: <Pending>retention period, including any period required for tax or accounting</Pending>.
            </p>
          ),
        },
        {
          id: 'security',
          title: 'Security',
          body: (
            <p>
              The website is served over HTTPS, collects no passwords or payment details, and validates and rate-limits form submissions. Access to messages and order details is limited to the people who need them. No system is perfectly secure; if a personal data breach affects you, we will notify you and the Data Protection Board of India as the law requires.
            </p>
          ),
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: (
            <>
              <p>Under the DPDP Act you can:</p>
              <ul>
                <li>ask for a summary of the personal data we hold about you and how it is used;</li>
                <li>ask us to correct, complete, update or erase it;</li>
                <li>withdraw consent you have given;</li>
                <li>have a grievance addressed by us; and</li>
                <li>nominate another person to exercise your rights if you die or become incapable.</li>
              </ul>
              <p>Contact us using the details below. If you&apos;re not satisfied with our response, you may complain to the Data Protection Board of India.</p>
            </>
          ),
        },
        {
          id: 'children',
          title: 'Children',
          body: <p>This website is not directed at children, and we do not knowingly collect personal data from anyone under 18.</p>,
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>We&apos;ll update this page when our practices change and revise the “last updated” date above.</p>,
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
