import type { LeafTone } from '@/lib/scene/rivendel/air';
import type { FaceTone, StrokeTone } from '@/lib/scene/rivendel/marks';
import type { CrownTone } from '@/lib/scene/rivendel/groves';
import { cx } from '@/lib/ui/cx';

export const HOUSE: Record<FaceTone, string> = {
  wall: 'fill-ochre-100 dark:fill-[color-mix(in_oklab,var(--color-ochre-500)_50%,var(--color-cloud-600))]',
  wallShade:
    'fill-ochre-200 dark:fill-[color-mix(in_oklab,var(--color-ochre-600)_45%,var(--color-cloud-700))]',
  roof: 'fill-ochre-300 dark:fill-[color-mix(in_oklab,var(--color-ochre-700)_50%,var(--color-cloud-700))]',
  roofShade:
    'fill-ochre-500 dark:fill-[color-mix(in_oklab,var(--color-ochre-800)_42%,var(--color-cloud-800))]',
  tile: 'fill-ochre-400/55 dark:fill-ochre-900/40',
  stone:
    'fill-ochre-200 dark:fill-[color-mix(in_oklab,var(--color-ochre-600)_45%,var(--color-cloud-700))]',
  stoneShade:
    'fill-ochre-400 dark:fill-[color-mix(in_oklab,var(--color-ochre-800)_42%,var(--color-cloud-800))]',
  hollow: 'fill-ochre-800 dark:fill-ochre-900',
  glow: 'fill-ochre-700 dark:fill-ochre-300',
  lamp: 'fill-ochre-200 dark:fill-ochre-100',
};

export const HOUSE_INK = 'stroke-ochre-900/65 dark:stroke-cloud-950/80';

export const HOUSE_LINE: Record<StrokeTone | 'edge', string> = {
  beam: 'stroke-ochre-100 dark:stroke-[color-mix(in_oklab,var(--color-ochre-400)_55%,var(--color-cloud-600))]',
  rib: 'stroke-ochre-100 dark:stroke-[color-mix(in_oklab,var(--color-ochre-400)_50%,var(--color-cloud-600))]',
  back: 'stroke-ochre-500 dark:stroke-cloud-700',
  fine: 'stroke-ochre-100 dark:stroke-[color-mix(in_oklab,var(--color-ochre-500)_60%,var(--color-cloud-600))]',
  lead: 'stroke-ochre-900/60 dark:stroke-ochre-700/70',
  ink: 'stroke-ochre-800/45 dark:stroke-cloud-950/50',
  edge: 'stroke-ochre-800/80 dark:stroke-cloud-950/90',
};

export const CROWN: Record<CrownTone, { body: string; shade: string; light: string }> = {
  gold: {
    body: 'fill-ochre-400 dark:fill-ochre-700',
    shade: 'fill-ochre-600/70 dark:fill-ochre-900/70',
    light: 'fill-ochre-200/90 dark:fill-ochre-500/70',
  },
  rust: {
    body: 'fill-[color-mix(in_oklab,var(--color-amber-600)_42%,var(--color-ochre-400))] dark:fill-[color-mix(in_oklab,var(--color-amber-800)_55%,var(--color-ochre-700))]',
    shade: 'fill-amber-800/35 dark:fill-amber-900/80',
    light: 'fill-ochre-300/75 dark:fill-ochre-500/55',
  },
  straw: {
    body: 'fill-ochre-300 dark:fill-ochre-800',
    shade: 'fill-ochre-500/70 dark:fill-ochre-900',
    light: 'fill-ochre-100/90 dark:fill-ochre-600/70',
  },
};

export const CROWN_INK = 'stroke-ochre-900/45 dark:stroke-cloud-950/60';

export const LEAF: Record<LeafTone, string> = {
  gold: 'text-ochre-500 dark:text-ochre-500',
  rust: 'text-[color-mix(in_oklab,var(--color-amber-600)_52%,var(--color-ochre-400))]',
  straw: 'text-ochre-600 dark:text-ochre-600',
};

export const WATER = {
  bed: 'bg-cloud-50 dark:bg-cloud-500',
  deep: 'stroke-sky-300/80 dark:stroke-cloud-700/70',
  bright: 'stroke-white dark:stroke-cloud-200/70',
} as const;

const FIR =
  'fill-[color-mix(in_oklab,var(--color-sky-900)_74%,var(--color-ochre-700))] dark:fill-cloud-950';
const FIR_SHADE = 'fill-cloud-950/35 dark:fill-cloud-950';

export const PINE = {
  near: { body: FIR, shade: FIR_SHADE },
  house: { body: cx(FIR, '[fill-opacity:0.9] dark:fill-cloud-900'), shade: FIR_SHADE },
  ledge: { body: cx(FIR, '[fill-opacity:0.7]'), shade: 'fill-cloud-950/20 dark:fill-cloud-950' },
  crest: { body: cx(FIR, '[fill-opacity:0.55] dark:[fill-opacity:1]'), shade: 'fill-cloud-950/10' },
  far: { body: cx(FIR, '[fill-opacity:0.5] dark:fill-cloud-800'), shade: 'fill-cloud-950/10' },
} as const;
