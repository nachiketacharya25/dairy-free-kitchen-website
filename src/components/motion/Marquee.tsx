// Pure CSS marquee; duplicated track for a seamless loop. Decorative only.
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          {t}
          <span aria-hidden className="text-[0.6em] opacity-50">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <div className="flex w-max animate-marquee motion-reduce:animate-none hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
