import type { ReactNode } from 'react';
import { SplitHeading } from '@/components/motion/SplitHeading';

// Poster band: matcha, with the title at billboard size.
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="-mt-16 mb-10 overflow-hidden bg-matcha pt-16 text-cream lg:-mt-20 lg:mb-14 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-10 lg:pb-14 lg:pt-14">
        <p className="eyebrow text-ink">{eyebrow}</p>
        <SplitHeading as="h1" onScroll={false} className="mt-3 max-w-5xl text-[clamp(3.4rem,11vw,9rem)] leading-[0.84]">
          {title}
        </SplitHeading>
        {children && <div className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink">{children}</div>}
      </div>
    </header>
  );
}
