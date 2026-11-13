'use client';
import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import { animate, stagger, utils } from 'animejs';
import { BookOpen, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WhatsAppIcon } from '@/components/ui/icons';
import { whatsappUrl } from '@/lib/whatsapp';
import { directionsUrl, site, telUrl } from '@/content/site';

type Action = { label: string; hint: string; icon: ReactNode; href: string; event?: Parameters<typeof TrackedLink>[0]['event'] };

// Only channels that actually exist are rendered.
const actions: Action[] = [
  { label: 'View menu', hint: 'Prices & dishes', icon: <BookOpen />, href: '/menu' },
  ...(site.ordering.zomato || site.ordering.whatsapp ? [{ label: 'Order', hint: 'Zomato or WhatsApp', icon: <ShoppingBag />, href: '/order' }] : []),
  { label: 'Call', hint: site.phoneDisplay, icon: <Phone />, href: telUrl, event: 'phone_click' as const },
  ...(site.whatsapp ? [{ label: 'WhatsApp', hint: 'Message us', icon: <WhatsAppIcon />, href: whatsappUrl(), event: 'whatsapp_click' as const }] : []),
  { label: 'Directions', hint: 'Fatehgunj', icon: <MapPin />, href: directionsUrl, event: 'directions_click' as const },
];

export function QuickActions() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const icons = el.querySelectorAll('[data-qa-icon]');
    utils.set(icons, { opacity: 0, scale: 0.4 });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      animate(icons, {
        scale: 1,
        rotate: [-25, 0],
        opacity: 1,
        delay: stagger(70),
        duration: 900,
        ease: 'outElastic(1, .6)',
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls =
    'group flex h-full min-h-24 flex-col justify-between gap-4 rounded-2xl border border-line bg-paper p-4 transition-[border-color,background-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-green/40 hover:bg-white sm:p-5';
  const inner = (a: Action) => (
    <>
      <span data-qa-icon className="grid size-10 place-items-center rounded-full bg-green text-cream [&_svg]:size-[1.1rem]" aria-hidden>
        {a.icon}
      </span>
      <span>
        <span className="block font-semibold text-green-deep">{a.label}</span>
        <span className="block text-xs text-muted">{a.hint}</span>
      </span>
    </>
  );

  return (
    <section aria-label="Quick actions" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
      <ul ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {actions.map((a) => (
          <li key={a.label} className={a.label === 'View menu' ? 'col-span-2 sm:col-span-1' : undefined}>
            {a.event ? (
              <TrackedLink event={a.event} params={{ source: 'quick_actions' }} href={a.href} className={cls}>
                {inner(a)}
              </TrackedLink>
            ) : (
              <Link href={a.href} className={cls}>
                {inner(a)}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
