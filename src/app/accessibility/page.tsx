import { LegalContact, LegalPage } from '@/components/legal/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Accessibility Statement',
  description: `Accessibility of the ${site.name} website: what we support, known limitations, and how to get help.`,
  path: '/accessibility',
});

export default function Accessibility() {
  return (
    <LegalPage
      path="/accessibility"
      title="Accessibility"
      intro={<p>We want everyone to be able to browse our menu, find us and order easily. This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>}
      sections={[
        {
          id: 'support',
          title: 'What we’ve built in',
          body: (
            <ul>
              <li>Semantic headings, landmarks and a “skip to content” link.</li>
              <li>Full keyboard navigation with visible focus, including the menu, order list and photo viewer.</li>
              <li>Text alternatives for every food photo.</li>
              <li>Colour contrast checked against WCAG AA.</li>
              <li>Respect for your device’s “reduce motion” setting: 3D effects, parallax and animations are turned off.</li>
              <li>Labelled form fields with clear error messages.</li>
              <li>Large touch targets and a bottom action bar on phones.</li>
            </ul>
          ),
        },
        {
          id: 'limits',
          title: 'Known limitations',
          body: (
            <ul>
              <li>The 3D photo effects on large screens are decorative; the same photos and information are available as normal images and text.</li>
              <li>The Google Map is third-party content we don&apos;t control; the address, directions link and phone number are always available as text.</li>
              <li>Ordering on Zomato and WhatsApp happens in those services, whose accessibility we don&apos;t control.</li>
            </ul>
          ),
        },
        {
          id: 'help',
          title: 'Need help or found a problem?',
          body: <p>Call or WhatsApp {site.phoneDisplay} — we can help you with the menu or your order, and fix any problem you&apos;ve found on the site.</p>,
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
