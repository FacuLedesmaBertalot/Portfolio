import type { RockTones } from '@/components/scene/stone/RockHeap';

export const SLAB_ROCK: RockTones = {
  top: 'fill-cloud-200 dark:fill-cloud-700',
  warmTop: 'fill-cloud-300 dark:fill-cloud-700',
  front: 'fill-cloud-600 dark:fill-cloud-950',
  side: 'fill-cloud-400 dark:fill-cloud-800',
  strata: 'stroke-cloud-900/40 dark:stroke-cloud-600/50',
  edge: 'stroke-cloud-900/70 dark:stroke-cloud-600/70',
};

export const CITY_STONE = {
  white: 'fill-cloud-50 dark:fill-cloud-500',
  pale: 'fill-cloud-200 dark:fill-cloud-600',
  cool: 'fill-cloud-300 dark:fill-cloud-600',
  deep: 'fill-cloud-400 dark:fill-cloud-700',
  roof: 'fill-sky-100 dark:fill-cloud-600',
  roofShade: 'fill-cloud-400 dark:fill-cloud-800',
} as const;

export const CITY_INK = {
  window: 'fill-cloud-600 dark:fill-ochre-300',
  niche: 'fill-cloud-500/45 dark:fill-cloud-900/55',
  facet: 'fill-cloud-400/35 dark:fill-cloud-700/50',
  door: 'fill-cloud-800 dark:fill-cloud-950',
  bar: 'stroke-cloud-500 dark:stroke-cloud-600',
  edge: 'stroke-cloud-700/70 dark:stroke-cloud-900/80',
  course: 'stroke-cloud-600/45 dark:stroke-cloud-900/50',
} as const;
