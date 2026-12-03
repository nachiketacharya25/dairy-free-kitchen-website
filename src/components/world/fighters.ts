import { getItem } from '@/content/menu';

// The three dishes that own a colour world and a model on the 3D stage.
export const fighters = [
  { world: 'tea', item: getItem('iced-tea')!, short: 'Iced Tea' },
  { world: 'arrabbiata', item: getItem('classic-arrabbiata')!, short: 'Arrabbiata' },
  { world: 'wrap', item: getItem('crispy-chili-tofu-wrap')!, short: 'Tofu Wrap' },
] as const;

export type World = (typeof fighters)[number]['world'];
export const fighterOf = (world: World) => fighters.find((f) => f.world === world)!;
