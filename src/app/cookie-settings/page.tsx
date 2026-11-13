import Link from 'next/link';
import { ConsentPreferences } from '@/components/layout/Consent';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Cookie Settings',
  description: 'Choose which optional cookies The Dairy-Free Kitchen website may use, and change or withdraw your consent at any time.',
  path: '/cookie-settings',
});

export default function CookieSettings() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Cookie settings">
        <p>
          Turn optional cookies on or off. Necessary storage can&apos;t be switched off because the site needs it. Details are in the <Link href="/cookie-policy" className="text-green underline underline-offset-4">cookie policy</Link>.
        </p>
      </PageHeader>
      <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-10">
        <ConsentPreferences />
      </div>
    </>
  );
}
