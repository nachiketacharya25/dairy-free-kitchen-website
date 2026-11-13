'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { Logo } from './Logo';
import { mainNav } from './nav';
import { useCart } from '@/components/menu/CartProvider';
import { Dialog } from '@/components/ui/Dialog';
import { btn } from '@/components/ui/styles';

export function Header() {
  const pathname = usePathname();
  const { count, setOpen: openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled ? 'bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-10">
        <Logo priority />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {mainNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:text-green aria-[current=page]:text-green"
            >
              {l.label}
              <span
                aria-hidden
                className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-green transition-transform duration-500 ease-out-expo ${isActive(l.href) ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openCart(true)}
            className="relative grid size-11 place-items-center rounded-full text-green transition-colors hover:bg-green/5"
            aria-label={`Your order, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid min-w-5 place-items-center rounded-full bg-chili px-1 text-[0.65rem] font-bold leading-5 text-white">
                {count}
              </span>
            )}
          </button>
          <div className="hidden md:block">
            <Link href="/order" className={btn.primary}>
              Order
            </Link>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-green md:hidden"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label="Navigation" variant="full" className="flex h-full flex-col bg-green-deep px-6 pb-10 pt-4 text-cream">
        <div className="flex items-center justify-between">
          <Logo tone="light" />
          <button type="button" autoFocus onClick={() => setMenuOpen(false)} className="grid size-11 place-items-center rounded-full" aria-label="Close navigation">
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-14 flex flex-col">
          {[{ href: '/', label: 'Home' }, ...mainNav, { href: '/order', label: 'Order' }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              aria-current={pathname === l.href ? 'page' : undefined}
              className="border-b border-cream/15 py-4 font-display text-4xl aria-[current=page]:italic aria-[current=page]:text-sage"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </Dialog>
    </header>
  );
}
