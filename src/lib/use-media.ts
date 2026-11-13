'use client';
import { useSyncExternalStore } from 'react';

// Server snapshot is `serverValue`, so markup never depends on the client's media.
export function useMedia(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)', true);
// WebGL only where it pays off: fine pointer, wide screen, no reduced motion.
export const useRichMotion = () =>
  useMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
