import { LAND_FRAME, WASH_FLOOR } from '@/lib/scene/blackGate/view';
import { mistBanks } from '@/lib/scene/mistBanks';
import type { CloudBank } from '@/lib/scene/sceneAtmosphere';
import { points, ridge, roughen, washSpan } from '@/lib/scene/sceneGeometry';
import { blooms, gullies, hatch, streaks } from '@/lib/scene/sceneStrokes';
import type { MurkBank } from '@/lib/scene/skyMurk';

const crag = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 4, amplitude, seed });

const hillLine = crag(
  `-1900,470 -1300,430 -900,462 -500,420 -260,448 -60,430 80,462 200,480 330,486 470,478 600,456
   760,420 900,440 1100,396 1400,430 1800,400 2300,440 2900,420`,
  26,
  853,
);
export const hills = ridge(hillLine, LAND_FRAME);
export const hillGullies = gullies(hillLine, { seed: 857, every: 3, length: [14, 46], lean: 0.3 });
export const hillBlooms = blooms(
  { x: -300, y: 470, width: 1700, height: 90 },
  { count: 9, seed: 859, size: [40, 110] },
);

const plainLine = crag(`-1900,556 -600,550 -100,556 200,560 420,572 2900,580`, 5, 863);
export const plain = ridge(plainLine, LAND_FRAME);
export const plainStreaks = streaks(
  { x: -400, y: 580, width: 1500, height: 300 },
  { count: 120, seed: 877 },
);
export const plainBlooms = blooms(
  { x: -300, y: 600, width: 1200, height: 200 },
  { count: 12, seed: 881, size: [50, 130] },
);
export const plainHatch = hatch(
  { x: -300, y: 600, width: 1200, height: 220 },
  { count: 60, seed: 883, lean: 1.6, length: [5, 14] },
);
export const road =
  'M304 598 C300 640 246 662 254 704 C270 770 350 800 350 1600 L700 1600 C560 800 372 740 350 694 C344 668 372 650 373 617 Z';

export const PASS_WASH = {
  hills: washSpan(hillLine, WASH_FLOOR),
  plain: washSpan(plainLine, WASH_FLOOR),
} as const;

export const hillHaze = mistBanks({
  span: [-1800, 2800],
  y: [470, 510],
  width: [300, 560],
  height: [60, 110],
  gap: [-40, 180],
  seconds: [56, 92],
  seed: 887,
});
export const valleyMist = mistBanks({
  span: [-1800, 2800],
  y: [690, 760],
  width: [200, 420],
  height: [48, 100],
  gap: [60, 260],
  seconds: [60, 96],
  seed: 907,
});
export const valleyWisps: readonly CloudBank[] = [
  { x: 60, y: 560, scale: 0.42, duration: '70s', reverse: true },
  { x: 730, y: 350, scale: 0.4, duration: '82s', reverse: false },
];

export const passMurk: readonly MurkBank[] = [
  { x: 120, y: -60, rx: 760, ry: 130, tone: 'ash', weight: 0.8, duration: '104s', reverse: false },
  { x: 980, y: 10, rx: 640, ry: 110, tone: 'ash', weight: 0.6, duration: '92s', reverse: true },
  { x: -120, y: 130, rx: 560, ry: 60, tone: 'ash', weight: 0.6, duration: '86s', reverse: true },
  { x: 560, y: 150, rx: 520, ry: 46, tone: 'ember', weight: 0.45, duration: '98s', reverse: false },
  { x: 300, y: 250, rx: 620, ry: 50, tone: 'ash', weight: 0.4, duration: '78s', reverse: false },
  { x: 1300, y: 220, rx: 620, ry: 90, tone: 'ash', weight: 0.45, duration: '110s', reverse: true },
  { x: 60, y: 380, rx: 560, ry: 60, tone: 'ember', weight: 0.4, duration: '88s', reverse: false },
];
