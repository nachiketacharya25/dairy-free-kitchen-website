'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { DishCard } from './DishCard';
import { activeCategories, menu, type CategoryId, type MenuItem } from '@/content/menu';
import { track } from '@/lib/analytics';

const filters = [
  { id: 'nut-free', label: 'Nut-free', test: (m: MenuItem) => m.dietaryTags.includes('nut-free') },
  { id: 'gluten-free', label: 'Gluten-free option', test: (m: MenuItem) => m.dietaryTags.includes('gluten-free-option') },
  { id: 'pre-order', label: 'Pre-order & seasonal', test: (m: MenuItem) => m.preorder || m.seasonal },
  { id: 'with-price', label: 'Order now', test: (m: MenuItem) => m.available && m.price !== null },
] as const;
type FilterId = (typeof filters)[number]['id'];

const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function MenuBrowser() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<FilterId[]>([]);
  const [current, setCurrent] = useState<CategoryId>(activeCategories[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const clickScrolling = useRef(false);

  useEffect(() => track('menu_view'), []);

  const results = useMemo(() => {
    const q = normalise(query.trim());
    return menu.filter((m) => {
      if (q && !normalise(`${m.name} ${m.description ?? ''} ${m.ingredients?.join(' ') ?? ''}`).includes(q)) return false;
      return active.every((id) => filters.find((f) => f.id === id)!.test(m));
    });
  }, [query, active]);

  const sections = activeCategories
    .map((c) => ({ ...c, items: results.filter((m) => m.category === c.id) }))
    .filter((s) => s.items.length > 0);

  // Scroll-spy: highlight the category currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (clickScrolling.current) return;
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setCurrent(visible.target.id.replace('cat-', '') as CategoryId);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    document.querySelectorAll('[data-category-section]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections.length, query, active]);

  // Keep the active tab visible inside the horizontally scrolling tab bar.
  useEffect(() => {
    tabsRef.current?.querySelector(`[data-tab="${current}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [current]);

  const jump = (id: CategoryId) => {
    setCurrent(id);
    clickScrolling.current = true;
    const el = document.getElementById(`cat-${id}`);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => (clickScrolling.current = false), 900);
  };

  const toggle = (id: FilterId) => setActive((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  const reset = () => {
    setQuery('');
    setActive([]);
  };

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-paper/90 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-10 lg:px-10">
        <LayoutGroup>
          <nav aria-label="Menu categories">
            <div ref={tabsRef} className="flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
              {sections.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-tab={s.id}
                  onClick={() => jump(s.id)}
                  aria-current={current === s.id ? 'true' : undefined}
                  className="relative min-h-11 shrink-0 rounded-full px-4 text-sm font-medium text-ink/70 transition-colors aria-[current=true]:text-cream"
                >
                  {current === s.id && (
                    <motion.span layoutId="menu-tab" className="absolute inset-0 rounded-full bg-green" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{s.name.replace(/^Vegan /, '')}</span>
                </button>
              ))}
            </div>
          </nav>
        </LayoutGroup>
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="menu-search" className="sr-only">Search the menu</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes or ingredients"
            autoComplete="off"
            className="min-h-12 w-full rounded-full border border-line bg-paper pl-11 pr-11 text-base placeholder:text-muted/80 focus:border-green focus:outline-none focus-visible:ring-2 focus-visible:ring-green/30"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-ink" aria-label="Clear search">
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
        <fieldset className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <legend className="sr-only">Filter dishes</legend>
          {filters.map((f) => {
            const on = active.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(f.id)}
                className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-green bg-green text-cream' : 'border-line bg-paper text-ink/80 hover:border-green/50'}`}
              >
                {f.label}
              </button>
            );
          })}
        </fieldset>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {results.length === 0 ? 'No dishes found.' : `${results.length} ${results.length === 1 ? 'dish' : 'dishes'} shown.`}
      </p>

      {sections.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-line px-6 py-20 text-center">
          <p className="font-display text-3xl text-green-deep">No dishes found.</p>
          <p className="mt-2 text-muted">Try a different word, or clear the filters.</p>
          <button type="button" onClick={reset} className="mt-6 min-h-11 rounded-full bg-green px-6 text-sm font-semibold text-cream">
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-20">
          {sections.map((s) => (
            <section key={s.id} id={`cat-${s.id}`} data-category-section aria-labelledby={`h-${s.id}`} className="scroll-mt-40 lg:scroll-mt-44">
              <div className="flex items-baseline gap-4 border-b border-line pb-4">
                <h2 id={`h-${s.id}`} className="text-4xl text-green-deep sm:text-5xl">{s.name}</h2>
                <span className="text-sm text-muted">{s.items.length}</span>
              </div>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence initial={false} mode="popLayout">
                  {s.items.map((m, i) => (
                    <motion.li
                      key={m.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15, delay: 0 } }}
                      transition={{ duration: 0.35, delay: Math.min(i, 6) * 0.03 }}
                    >
                      <DishCard item={m} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
