import type { CloudBank } from '@/lib/scene/sceneAtmosphere';
import type { MurkBank } from '@/lib/scene/skyMurk';

export const shireSky: readonly MurkBank[] = [
  { x: 520, y: 250, rx: 900, ry: 120, tone: 'ash', weight: 0.9, duration: '132s', reverse: false },
  { x: 1300, y: 60, rx: 620, ry: 150, tone: 'ember', weight: 0.7, duration: '118s', reverse: true },
  { x: 900, y: 340, rx: 1100, ry: 80, tone: 'ash', weight: 0.9, duration: '140s', reverse: true },
];

export const shireClouds: readonly CloudBank[] = [
  { x: 1180, y: 110, scale: 1.7, duration: '150s', reverse: false },
  { x: 640, y: 180, scale: 1.5, duration: '128s', reverse: true },
  { x: 160, y: 230, scale: 1.2, duration: '116s', reverse: false },
  { x: 1560, y: 220, scale: 1.1, duration: '124s', reverse: true },
  { x: -180, y: 110, scale: 1.4, duration: '142s', reverse: true },
];

export const hearthSmoke = [
  { dx: 120, delay: '0s', duration: '9s', r: 22 },
  { dx: 150, delay: '-1.8s', duration: '10s', r: 27 },
  { dx: 96, delay: '-3.4s', duration: '9s', r: 20 },
  { dx: 170, delay: '-5.2s', duration: '11s', r: 30 },
  { dx: 134, delay: '-7.1s', duration: '10s', r: 24 },
] as const;
