import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import type { CloudBank, MistBand } from '@/lib/scene/sceneAtmosphere';
import { points, ridge, roughen, washSpan, type RidgeFrame } from '@/lib/scene/sceneGeometry';
import type { MurkBank } from '@/lib/scene/skyMurk';
import { blooms, gullies, hatch, streaks } from '@/lib/scene/sceneStrokes';

export const TOWER_VIEW = { width: 1000, height: 1000 } as const;

const WASH_FLOOR = 1700;
const FRAME: RidgeFrame = { floor: 6000, left: -12000, right: 13000 };

const crag = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 4, amplitude, seed });

const farLine = crag(
  `-1900,760 -1500,700 -1300,742 -1100,664 -900,722 -700,646 -520,704 -320,688 -120,736 60,690
   220,724 380,676 520,716 680,664 840,722 1040,650 1240,704 1460,640 1700,712 2000,680 2400,724
   2900,700`,
  44,
  307,
);
export const farRange = ridge(farLine, FRAME);
export const farBlooms = blooms(
  { x: -300, y: 650, width: 1400, height: 120 },
  { count: 10, seed: 311, size: [50, 120] },
);

const plateauLine = crag(
  `-1900,926 -1000,918 -400,928 0,914 300,922 600,912 900,924 1400,916 2900,926`,
  8,
  313,
);
export const plateau = ridge(plateauLine, FRAME);
export const plateauStreaks = streaks(
  { x: -200, y: 926, width: 1400, height: 140 },
  { count: 70, seed: 317 },
);

const cragLine = crag(
  `-1900,1030 -700,1020 -400,1004 -200,976 -60,942 20,920 70,896 110,918 150,904 196,944
   260,974 360,992 460,1002 560,1004 660,994 740,972 806,946 846,914 880,898 920,926 980,948
   1060,984 1400,1010 2900,1016`,
  12,
  331,
);
export const crags = ridge(cragLine, FRAME);
export const TOWER_WASH = {
  far: washSpan(farLine, WASH_FLOOR),
  plateau: washSpan(plateauLine, WASH_FLOOR),
  crag: washSpan(cragLine, WASH_FLOOR),
} as const;
export const cragGullies = gullies(cragLine, { seed: 337, every: 2, length: [30, 90], lean: 0.25 });
export const cragHatch = hatch(
  { x: -300, y: 890, width: 1400, height: 160 },
  { count: 120, seed: 347, lean: 0.45, length: [8, 22] },
);

export const wasteStreaks = streaks(
  { x: -2200, y: 1080, width: 5600, height: 1500 },
  { count: 260, seed: 349 },
);

export const footMist: readonly MistBand[] = [
  { y: 950, height: 70, duration: '56s', reverse: false, span: [-1800, 2800] },
];

export const towerWisps: readonly CloudBank[] = [
  { x: 90, y: 560, scale: 0.4, duration: '62s', reverse: false },
  { x: 900, y: 420, scale: 0.3, duration: '78s', reverse: true },
];

export const farMist: readonly MistBand[] = [
  { y: 700, height: 110, duration: '44s', reverse: true, span: [-1800, 2800] },
];

const bank = (
  [x, y]: readonly [x: number, y: number],
  [rx, ry]: readonly [rx: number, ry: number],
  rest: Pick<MurkBank, 'tone' | 'weight' | 'duration' | 'reverse'>,
): MurkBank => ({ x, y, rx, ry, ...rest });

export const towerMurk: readonly MurkBank[] = [
  bank([-200, -80], [720, 200], { tone: 'ash', weight: 0.75, duration: '110s', reverse: false }),
  bank([560, -140], [640, 190], { tone: 'ash', weight: 0.8, duration: '96s', reverse: true }),
  bank([1200, 20], [560, 160], { tone: 'ash', weight: 0.35, duration: '120s', reverse: false }),
  bank([160, 330], [620, 150], { tone: 'ash', weight: 0.6, duration: '88s', reverse: true }),
  bank([840, 420], [520, 130], { tone: 'ash', weight: 0.3, duration: '104s', reverse: false }),
  bank([-260, 620], [700, 150], { tone: 'ash', weight: 0.55, duration: '92s', reverse: false }),
  bank([560, 600], [600, 120], { tone: 'ash', weight: 0.45, duration: '84s', reverse: true }),
  bank([500, 110], [620, 70], { tone: 'ember', weight: 0.45, duration: '76s', reverse: false }),
  bank([380, 300], [520, 70], { tone: 'ember', weight: 0.3, duration: '90s', reverse: true }),
];

export const TOWER_LAYERS = {
  sky: 'backdrop',
  far: { z: 2.4 },
  tower: { z: 1 },
  base: { z: 0.85 },
  near: { z: 0.55 },
} as const satisfies Record<string, RelayKind>;
