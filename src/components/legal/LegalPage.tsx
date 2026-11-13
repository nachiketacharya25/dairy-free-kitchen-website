import Link from 'next/link';
import type { ReactNode } from 'react';
import { legalNav } from '@/components/layout/nav';
import { site } from '@/content/site';

// Inline marker for a value the restaurant still has to confirm. Visible on
// purpose: these pages must not pretend to be complete.
export function Pending({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-[#f3e3c3] px-1.5 py-0.5 text-[0.95em] text-ink">
      [To be confirmed by the restaurant: {children}]
    </mark>
  );
}

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  title,
  intro,
  sections,
  path,
}: {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  path: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-10 lg:pt-16">
      <div className="grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Policies" className="lg:sticky lg:top-28">
            <p className="eyebrow text-green-soft">Policies</p>
            <ul className="mt-4 space-y-1 text-sm">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === path ? 'page' : undefined}
                    className="block rounded-lg px-3 py-2 text-ink/75 hover:bg-cream aria-[current=page]:bg-cream aria-[current=page]:font-semibold aria-[current=page]:text-green-deep"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="lg:col-span-8 lg:col-start-5">
          <h1 className="text-[clamp(2.6rem,6vw,4.4rem)] leading-[1] text-green-deep">{title}</h1>
          <p className="mt-4 text-sm text-muted">
            Last updated: {site.legal.effectiveDate ?? <Pending>effective date</Pending>}
          </p>
          <div className="mt-6 rounded-2xl border border-line bg-cream p-5 text-sm leading-relaxed text-ink/80">
            This page describes how this website and our ordering channels work today. It is a working document that has not been reviewed by a lawyer; items marked “to be confirmed” are being finalised by {site.name}.
          </div>
          <div className="mt-8 text-lg leading-relaxed text-ink/85">{intro}</div>

          <nav aria-label="On this page" className="mt-10 rounded-2xl border border-line p-5">
            <p className="text-sm font-semibold text-green-deep">On this page</p>
            <ol className="mt-3 grid list-decimal gap-1.5 pl-5 text-sm text-ink/75 sm:grid-cols-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-green hover:underline">{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal-prose mt-12 space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2 id={`${s.id}-h`} className="text-3xl text-green-deep">
                  <span className="mr-3 text-green-soft/70">{i + 1}.</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-ink/85">{s.body}</div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

// Reusable contact block for the end of every policy.
export function LegalContact() {
  return (
    <ul className="list-none space-y-1 pl-0">
      <li>{site.legal.entityName ?? <Pending>registered business / legal entity name</Pending>}</li>
      <li>104, Park Avenue, Gymkhana Road, Fatehgunj, Vadodara, Gujarat 390002</li>
      <li>Phone / WhatsApp: {site.phoneDisplay}</li>
      <li>Email: {site.email ?? <Pending>contact email</Pending>}</li>
    </ul>
  );
}
