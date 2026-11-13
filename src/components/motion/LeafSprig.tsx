'use client';
import { useEffect, useRef } from 'react';
import { animate, stagger, svg, utils } from 'animejs';

// The botanical sprig from the DFK menu card, drawn stroke by stroke (anime.js).
const P0 = [8, 112], P1 = [70, 96], P2 = [120, 54], P3 = [196, 8];
const at = (t: number) => {
  const m = 1 - t;
  const f = (i: number) => m * m * m * P0[i] + 3 * m * m * t * P1[i] + 3 * m * t * t * P2[i] + t * t * t * P3[i];
  const d = (i: number) => 3 * m * m * (P1[i] - P0[i]) + 6 * m * t * (P2[i] - P1[i]) + 3 * t * t * (P3[i] - P2[i]);
  // Rounded so server and client render byte-identical transforms.
  const r = (n: number) => Math.round(n * 100) / 100;
  return { x: r(f(0)), y: r(f(1)), angle: r((Math.atan2(d(1), d(0)) * 180) / Math.PI) };
};
const leaves = [0.16, 0.3, 0.44, 0.58, 0.72, 0.86].flatMap((t, i) => {
  const { x, y, angle } = at(t);
  const side = i % 2 === 0 ? -1 : 1;
  const size = Math.round((1 - t * 0.35) * 100) / 100;
  return [{ x, y, rotate: Math.round((angle + side * 48) * 100) / 100, size }];
});
const tip = at(1);

export function LeafSprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const paths = svg.createDrawable(el.querySelectorAll('path'));
    utils.set(paths, { draw: '0 0' });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        animate(paths, { draw: ['0 0', '0 1'], duration: 1400, delay: stagger(110), ease: 'inOutQuad' });
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 204 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d={`M${P0} C${P1} ${P2} ${P3}`} />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rotate}) scale(${l.size})`}>
          <path d="M0 0 C7 -9 24 -11 34 0 C24 8 7 7 0 0 Z" />
          <path d="M2 0 L30 0" strokeWidth="0.6" />
        </g>
      ))}
      <g transform={`translate(${tip.x} ${tip.y}) rotate(${tip.angle})`}>
        <path d="M0 0 C6 -7 18 -8 26 0 C18 6 6 6 0 0 Z" />
      </g>
    </svg>
  );
}
