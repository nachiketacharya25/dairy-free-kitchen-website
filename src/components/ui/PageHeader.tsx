import type { ReactNode } from 'react';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 lg:px-10 lg:pb-10 lg:pt-12">
      <p className="eyebrow text-green-soft">{eyebrow}</p>
      <SplitHeading as="h1" onScroll={false} className="mt-3 max-w-4xl text-[clamp(2.6rem,6vw,4.75rem)] leading-[0.98] text-green-deep">
        {title}
      </SplitHeading>
      {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">{children}</div>}
    </header>
  );
}
