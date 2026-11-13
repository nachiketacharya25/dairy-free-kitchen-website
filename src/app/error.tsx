'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { btn } from '@/components/ui/styles';
import { site, telUrl } from '@/content/site';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center">
      <p className="eyebrow text-green-soft">Something went wrong</p>
      <h1 className="mt-4 text-5xl text-green-deep">Sorry — this page didn&apos;t load properly.</h1>
      <p className="mt-4 text-muted">Please try again. You can still order by calling {site.phoneDisplay}.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={btn.primary}>Try again</button>
        <a href={telUrl} className={btn.secondary}>Call us</a>
        <Link href="/" className={btn.ghost}>Home</Link>
      </div>
    </section>
  );
}
