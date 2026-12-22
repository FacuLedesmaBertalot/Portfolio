import type { ShireTone } from '@/lib/scene/shire/garden';

interface LeafTones {
  body: string;
  shade: string;
  light: string;
}

export const TREE: Record<ShireTone, LeafTones> = {
  dark: {
    body: 'fill-moss-700 dark:fill-moss-900',
    shade: 'fill-moss-900/60 dark:fill-cloud-950/60',
    light: 'fill-moss-500/75 dark:fill-moss-700/60',
  },
  green: {
    body: 'fill-moss-600 dark:fill-moss-800',
    shade: 'fill-moss-800/60 dark:fill-moss-900',
    light: 'fill-moss-400/80 dark:fill-moss-600/60',
  },
  olive: {
    body: 'fill-moss-500 dark:fill-moss-800',
    shade: 'fill-moss-700/70 dark:fill-moss-900',
    light: 'fill-moss-300/85 dark:fill-moss-600/70',
  },
  blossom: {
    body: 'fill-[color-mix(in_oklab,var(--color-amber-200)_62%,var(--color-ochre-200))] dark:fill-[color-mix(in_oklab,var(--color-amber-300)_40%,var(--color-cloud-600))]',
    shade: 'fill-amber-400/35 dark:fill-cloud-800/60',
    light: 'fill-amber-50/90 dark:fill-amber-100/45',
  },
};

export const HEDGE: LeafTones = {
  body: 'fill-moss-600 dark:fill-moss-900',
  shade: 'fill-moss-800/60 dark:fill-cloud-950/50',
  light: 'fill-moss-400/70 dark:fill-moss-700/60',
};

export const NEAR_SHRUB: LeafTones = {
  body: 'fill-moss-700 dark:fill-moss-900',
  shade: 'fill-moss-900/55 dark:fill-cloud-950/60',
  light: 'fill-moss-500/65 dark:fill-moss-800',
};

export const PETAL = 'fill-cloud-50 dark:fill-cloud-300/70';
export const TREE_INK = 'stroke-moss-900/45 dark:stroke-cloud-950/60';
export const TRUNK = 'stroke-ochre-800 dark:stroke-cloud-950';
export const LAND_INK = 'stroke-moss-900/45 dark:stroke-cloud-950/70';

export const DOOR = {
  frame:
    'fill-[color-mix(in_oklab,var(--color-moss-700)_62%,var(--color-sky-700))] dark:fill-[color-mix(in_oklab,var(--color-moss-800)_62%,var(--color-sky-900))]',
  light:
    'fill-[color-mix(in_oklab,var(--color-moss-500)_66%,var(--color-sky-600))] dark:fill-[color-mix(in_oklab,var(--color-moss-700)_62%,var(--color-sky-800))]',
  ink: 'stroke-moss-900/70 dark:stroke-cloud-950',
} as const;

export const STONE = {
  wall: 'fill-ochre-100 dark:fill-[color-mix(in_oklab,var(--color-ochre-600)_40%,var(--color-cloud-600))]',
  block:
    'fill-ochre-300/45 dark:fill-[color-mix(in_oklab,var(--color-ochre-700)_40%,var(--color-cloud-700))]',
  joint: 'stroke-ochre-700/35 dark:stroke-cloud-950/40',
  shadow: 'fill-cloud-700/35 dark:fill-cloud-950/55',
  arch: 'fill-cloud-300 dark:fill-cloud-600',
  archInk: 'stroke-cloud-700/60 dark:stroke-cloud-950/80',
} as const;
