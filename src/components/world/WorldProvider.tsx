'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { World } from './fighters';

const Ctx = createContext<{ world: World; setWorld: (w: World) => void }>({ world: 'tea', setWorld: () => {} });
export const useWorld = () => useContext(Ctx);

// The active dish. Recolours the page through [data-world] (globals.css) and
// tells the 3D stage which model to show.
export function WorldProvider({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState<World>('tea');
  useEffect(() => {
    document.documentElement.dataset.world = world;
  }, [world]);
  return <Ctx value={{ world, setWorld }}>{children}</Ctx>;
}
