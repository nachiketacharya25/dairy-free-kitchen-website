import { useSyncExternalStore } from 'react';

// Hash routing so the single file works from file://. "#/menu" ⇄ "/menu".
export const toHref = (href: string) => (href.startsWith('/') ? `#${href}` : href);
const read = () => {
  const h = location.hash;
  return h.startsWith('#/') ? h.slice(1).split('#')[0] || '/' : '/';
};
let path = read();
const subs = new Set<() => void>();
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#/') && location.hash !== '') return; // in-page anchor
  const next = read();
  if (next === path) return;
  path = next;
  subs.forEach((s) => s());
});
export const usePath = () =>
  useSyncExternalStore(
    (cb) => (subs.add(cb), () => subs.delete(cb)),
    () => path,
  );
