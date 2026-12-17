import type { Drifting } from '@/lib/scene/sceneAtmosphere';

export const SKY = { width: 1440, height: 900, anchor: 'xMidYMin' } as const;

export type MurkTone = 'ash' | 'ember';

export interface MurkBank extends Drifting {
  x: number;
  y: number;
  rx: number;
  ry: number;
  tone: MurkTone;
  weight: number;
}

export const highMurk: readonly MurkBank[] = [
  { x: 120, y: 70, rx: 460, ry: 90, tone: 'ash', weight: 0.45, duration: '110s', reverse: false },
  { x: 620, y: 40, rx: 520, ry: 100, tone: 'ash', weight: 0.7, duration: '96s', reverse: true },
  { x: 1120, y: 70, rx: 540, ry: 110, tone: 'ash', weight: 1, duration: '120s', reverse: false },
  { x: 1480, y: 150, rx: 420, ry: 120, tone: 'ash', weight: 1, duration: '88s', reverse: true },
  { x: 380, y: 210, rx: 400, ry: 80, tone: 'ash', weight: 0.4, duration: '104s', reverse: true },
  { x: 900, y: 230, rx: 520, ry: 110, tone: 'ash', weight: 0.9, duration: '92s', reverse: false },
  {
    x: 1300,
    y: 300,
    rx: 460,
    ry: 100,
    tone: 'ember',
    weight: 0.8,
    duration: '100s',
    reverse: true,
  },
];

export const lowMurk: readonly MurkBank[] = [
  { x: 260, y: 360, rx: 420, ry: 70, tone: 'ash', weight: 0.3, duration: '78s', reverse: false },
  { x: 700, y: 340, rx: 560, ry: 90, tone: 'ash', weight: 0.75, duration: '86s', reverse: true },
  { x: 1180, y: 330, rx: 600, ry: 110, tone: 'ash', weight: 1, duration: '74s', reverse: false },
  { x: 880, y: 450, rx: 520, ry: 80, tone: 'ember', weight: 0.9, duration: '82s', reverse: false },
  { x: 1360, y: 430, rx: 480, ry: 90, tone: 'ember', weight: 1, duration: '70s', reverse: true },
  { x: 500, y: 500, rx: 460, ry: 70, tone: 'ash', weight: 0.35, duration: '90s', reverse: true },
  { x: 1020, y: 600, rx: 620, ry: 100, tone: 'ash', weight: 0.9, duration: '84s', reverse: false },
  { x: 560, y: 660, rx: 520, ry: 80, tone: 'ash', weight: 0.4, duration: '96s', reverse: true },
];
