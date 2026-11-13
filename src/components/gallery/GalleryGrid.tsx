'use client';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { gallery, galleryCategories, type GalleryCategory } from '@/content/gallery';

const available = galleryCategories.filter((c) => gallery.some((g) => g.category === c));

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory | 'All'>('All');
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const shown = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + shown.length) % shown.length));
    },
    [shown.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const current = open === null ? null : shown[open];

  return (
    <>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {(['All', ...available] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors ${filter === c ? 'border-green bg-green text-cream' : 'border-line hover:border-green/50'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3">
        {shown.map((g, i) => (
          <li key={g.photo.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => {
                setDir(1);
                setOpen(i);
              }}
              className="group relative block w-full overflow-hidden rounded-xl bg-cream"
              aria-label={`Open photo: ${g.caption}`}
            >
              <Image
                src={g.photo.src}
                alt={g.photo.alt}
                width={g.photo.width}
                height={g.photo.height}
                sizes="(min-width: 1024px) 31vw, 48vw"
                loading={i < 8 ? 'eager' : 'lazy'}
                className="h-auto w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3 pt-10 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onClose={() => setOpen(null)} label="Photo viewer" variant="full" className="flex h-full flex-col bg-[#0f1612] text-cream">
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-sm tabular-nums text-cream/70" aria-live="polite">
            {open !== null && `${open + 1} / ${shown.length} — ${current?.caption}`}
          </p>
          <button type="button" autoFocus onClick={() => setOpen(null)} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close photo viewer">
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            {current && (
              <motion.figure
                key={current.photo.src}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 pb-6"
              >
                <div className="relative h-full max-h-[78dvh] w-full">
                  <Image src={current.photo.src} alt={current.photo.alt} fill sizes="100vw" className="object-contain" />
                </div>
                <figcaption className="font-display text-2xl italic">{current.caption}</figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
          <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/60" aria-label="Previous photo">
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/60" aria-label="Next photo">
            <ChevronRight className="size-6" aria-hidden />
          </button>
        </div>
      </Dialog>
    </>
  );
}
