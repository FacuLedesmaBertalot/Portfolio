import type { RockTones } from '@/components/scene/stone/RockHeap';

export const FAR_ROCK: RockTones = {
  top: 'fill-cloud-100 dark:fill-cloud-800',
  warmTop: 'fill-cloud-50 dark:fill-cloud-800',
  front: 'fill-cloud-200 dark:fill-cloud-900',
  side: 'fill-cloud-300 dark:fill-cloud-950',
  strata: 'stroke-cloud-500/40 dark:stroke-cloud-700/50',
  edge: 'stroke-cloud-500/55 dark:stroke-cloud-700/70',
};

export const CLIFF_ROCK: RockTones = {
  top: 'fill-cloud-100 dark:fill-cloud-800',
  warmTop: 'fill-ochre-100 dark:fill-cloud-800',
  front: 'fill-cloud-200 dark:fill-cloud-900',
  side: 'fill-cloud-400 dark:fill-cloud-950',
  strata: 'stroke-cloud-600/40 dark:stroke-cloud-700/60',
  edge: 'stroke-cloud-600/55 dark:stroke-cloud-700/80',
};

export const NEAR_ROCK: RockTones = {
  top: 'fill-cloud-300 dark:fill-cloud-700',
  warmTop: 'fill-ochre-200 dark:fill-cloud-700',
  front: 'fill-cloud-500 dark:fill-cloud-800',
  side: 'fill-cloud-700 dark:fill-cloud-950',
  strata: 'stroke-cloud-900/45 dark:stroke-cloud-600/50',
  edge: 'stroke-cloud-900/75 dark:stroke-cloud-600/70',
};

export const GATE_STONE = {
  lit: 'fill-cloud-400 dark:fill-cloud-600',
  mid: 'fill-cloud-500 dark:fill-cloud-700',
  dark: 'fill-cloud-700 dark:fill-cloud-900',
  wall: 'fill-cloud-500 dark:fill-cloud-800',
  hollow: 'fill-cloud-800 dark:fill-cloud-950',
  iron: 'fill-cloud-900 dark:fill-cloud-950',
  shade: 'fill-cloud-900/30 dark:fill-cloud-950/50',
  ember: 'fill-amber-400',
} as const;

export const GATE_PEN = {
  light: 'stroke-cloud-200 dark:stroke-cloud-500',
  groove: 'stroke-cloud-900/55 dark:stroke-cloud-950/80',
  joint: 'stroke-cloud-900/25 dark:stroke-cloud-950/45',
  iron: 'stroke-cloud-600 dark:stroke-cloud-700',
  edge: 'stroke-cloud-900/80 dark:stroke-cloud-400/45',
  ember: 'stroke-amber-500 dark:stroke-amber-400',
} as const;
