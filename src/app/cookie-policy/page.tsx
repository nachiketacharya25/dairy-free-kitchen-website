import Link from 'next/link';
import { LegalContact, LegalPage } from '@/components/legal/LegalPage';
import { analyticsId } from '@/lib/consent';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'Cookie Policy',
  description: `The cookies and browser storage used on the ${site.name} website, and how to control them.`,
  path: '/cookie-policy',
});

const rows = [
  { name: 'dfk_consent', type: 'Cookie (first-party)', category: 'Necessary', purpose: 'Remembers your cookie choices.', duration: '180 days' },
  { name: 'dfk_cart_v1', type: 'Local storage (first-party)', category: 'Necessary', purpose: 'Keeps your order list on this device until you send or clear it. Never sent to us automatically.', duration: 'Until cleared' },
  ...(analyticsId
    ? [{ name: '_ga, _ga_*', type: 'Cookie (Google Analytics)', category: 'Analytics', purpose: 'Counts visits and button taps anonymously. Set only after you opt in.', duration: 'Up to 2 years' }]
    : []),
  { name: 'Google Maps', type: 'Third-party (google.com)', category: 'Third-party content', purpose: 'Set by Google only if you press “Load Google Map”.', duration: 'Set by Google' },
];

export default function CookiePolicy() {
  return (
    <LegalPage
      path="/cookie-policy"
      title="Cookie Policy"
      intro={<p>We keep cookies to a minimum. Nothing optional runs until you say yes, and you can change your mind at any time.</p>}
      sections={[
        {
          id: 'what',
          title: 'What we use',
          body: (
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Category</th><th scope="col">Purpose</th><th scope="col">Duration</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name}><td className="font-mono text-xs">{r.name}</td><td>{r.type}</td><td>{r.category}</td><td>{r.purpose}</td><td>{r.duration}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: 'categories',
          title: 'Categories',
          body: (
            <ul>
              <li><strong>Necessary</strong> — required for the site to work; always on.</li>
              <li><strong>Analytics</strong> — {analyticsId ? 'off until you opt in.' : 'not currently used on this website.'}</li>
              <li><strong>Marketing</strong> — not currently used on this website.</li>
            </ul>
          ),
        },
        {
          id: 'control',
          title: 'Managing your choices',
          body: (
            <p>
              Change your choices on the <Link href="/cookie-settings">cookie settings</Link> page (also linked in the footer of every page). You can also block or delete cookies in your browser settings; the site will keep working, though your order list may be cleared.
            </p>
          ),
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
