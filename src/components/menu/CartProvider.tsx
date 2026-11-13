'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartLine } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';
import { getItem } from '@/content/menu';

type Cart = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (line: Omit<CartLine, 'qty'>) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = 'dfk_cart_v1';
export const lineKey = (l: Pick<CartLine, 'id' | 'variant'>) => `${l.id}::${l.variant ?? ''}`;

// Stored carts can be stale or edited by hand: keep only items still on the menu,
// at today's price.
function sanitize(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((l) => {
    const item = typeof l?.id === 'string' ? getItem(l.id) : undefined;
    const qty = Number(l?.qty);
    if (!item || item.price === null || !item.available || !Number.isInteger(qty) || qty < 1) return [];
    const variant = typeof l.variant === 'string' && item.variants?.includes(l.variant) ? l.variant : undefined;
    return [{ id: item.id, name: item.name, price: item.price, qty: Math.min(qty, 20), variant }];
  });
}

// The cart only builds a WhatsApp order message; no payment happens on this site.
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
      if (raw) setLines(sanitize(JSON.parse(raw)));
    } catch {
      /* storage blocked: cart still works for this visit */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, loaded]);

  const add = useCallback((line: Omit<CartLine, 'qty'>) => {
    setLines((prev) => {
      const k = lineKey(line);
      const hit = prev.find((l) => lineKey(l) === k);
      return hit ? prev.map((l) => (lineKey(l) === k ? { ...l, qty: Math.min(l.qty + 1, 20) } : l)) : [...prev, { ...line, qty: 1 }];
    });
    track('add_to_cart', { item_id: line.id });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(qty, 20) } : l))));
  }, []);

  const value = useMemo<Cart>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + l.qty * l.price, 0),
      open,
      setOpen,
      add,
      setQty,
      clear: () => setLines([]),
    }),
    [lines, open, add, setQty],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error('useCart must be used inside <CartProvider>');
  return c;
}
