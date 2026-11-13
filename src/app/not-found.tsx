import Link from 'next/link';
import { btn } from '@/components/ui/styles';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center">
      <p className="eyebrow text-green-soft">404</p>
      <h1 className="mt-4 text-6xl text-green-deep">This page isn&apos;t on the menu.</h1>
      <p className="mt-4 text-muted">The link may be old, or the page has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/menu" className={btn.primary}>See the menu</Link>
        <Link href="/" className={btn.secondary}>Go home</Link>
      </div>
    </section>
  );
}
