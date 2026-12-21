import { mistBanks } from '@/lib/scene/mistBanks';
import type { CloudBank } from '@/lib/scene/sceneAtmosphere';
import { num } from '@/lib/scene/sceneGeometry';
import type { MurkBank } from '@/lib/scene/skyMurk';
import { picker } from '@/lib/scene/stone/carve';

export const valeSky: readonly MurkBank[] = [
  { x: 1240, y: 60, rx: 620, ry: 110, tone: 'ash', weight: 0.8, duration: '132s', reverse: false },
  { x: 1560, y: 170, rx: 560, ry: 90, tone: 'ember', weight: 0.9, duration: '118s', reverse: true },
  {
    x: 1080,
    y: 210,
    rx: 460,
    ry: 80,
    tone: 'ember',
    weight: 0.7,
    duration: '126s',
    reverse: false,
  },
];

export const valeClouds: readonly CloudBank[] = [
  { x: 1180, y: 120, scale: 0.9, duration: '118s', reverse: false },
  { x: 1500, y: 90, scale: 1.2, duration: '136s', reverse: true },
];

const wallMist = mistBanks({
  span: [-1400, 2600],
  y: [400, 500],
  width: [240, 480],
  height: [50, 110],
  gap: [80, 300],
  seconds: [88, 130],
  seed: 2609,
});

export const poolMist = mistBanks({
  span: [200, 1800],
  y: [860, 950],
  width: [240, 460],
  height: [70, 130],
  gap: [-70, 90],
  seconds: [70, 104],
  seed: 2617,
});

const farPoolMist = mistBanks({
  span: [1240, 1900],
  y: [700, 780],
  width: [160, 280],
  height: [60, 110],
  gap: [-60, 40],
  seconds: [80, 110],
  seed: 2621,
});

export const backMist = [...farPoolMist, ...wallMist];

export type LeafTone = 'gold' | 'rust' | 'straw';

export interface Leaf {
  key: string;
  tone: LeafTone;
  vars: Record<`--leaf-${string}`, string>;
}

const LEAF_TONES: readonly LeafTone[] = ['gold', 'rust', 'straw'];
const LEAVES = 9;

export const leaves: readonly Leaf[] = Array.from({ length: LEAVES }, (_, index) => {
  const pick = picker(2647 + index * 17);
  const seconds = pick(15, 24);
  return {
    key: String(index),
    tone: LEAF_TONES[index % LEAF_TONES.length],
    vars: {
      '--leaf-x': `${num(((index + pick(0.1, 0.9)) / LEAVES) * 100)}%`,
      '--leaf-size': `${num(pick(9, 15))}px`,
      '--leaf-drift': `${num(pick(-16, -5))}vw`,
      '--leaf-spin': `${num(pick(200, 560))}deg`,
      '--leaf-duration': `${num(seconds)}s`,
      '--leaf-delay': `${num(-seconds * pick(0, 1))}s`,
    },
  };
});
