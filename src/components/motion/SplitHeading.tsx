'use client';
import { useRef, type ReactNode } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';

// Line-masked word reveal (GSAP SplitText). Text is real, readable markup first.
export function SplitHeading({
  children,
  id,
  as = 'h2',
  className,
  delay = 0,
  onScroll = true,
}: {
  children: ReactNode;
  id?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  onScroll?: boolean;
}) {
  const Tag = as as 'h2';
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      SplitText.create(ref.current, {
        type: 'lines,words',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.045,
            delay,
            scrollTrigger: onScroll ? { trigger: ref.current, start: 'top 85%', once: true } : undefined,
          }),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
