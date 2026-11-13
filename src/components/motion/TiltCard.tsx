'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useMedia } from '@/lib/use-media';
import type { ReactNode, PointerEvent } from 'react';

// Aceternity-style 3D card: the card tilts toward the pointer and a soft light
// follows it, so the photo reads like a physical print on the table.
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  // Hydration-safe: renders the plain card first, upgrades on fine-pointer devices.
  const enabled = useMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(y, [0, 1], [7, -7]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-9, 9]), spring);
  const glare = useTransform([x, y], ([gx, gy]: number[]) =>
    `radial-gradient(420px circle at ${gx * 100}% ${gy * 100}%, rgba(255,255,255,0.22), transparent 55%)`,
  );

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  if (!enabled) return <div className={className}>{children}</div>;

  return (
    <div style={{ perspective: 1100 }} onPointerMove={move} onPointerLeave={leave} className={className}>
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative h-full">
        {children}
        <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" />
      </motion.div>
    </div>
  );
}
