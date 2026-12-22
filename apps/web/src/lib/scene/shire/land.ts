import { shrubs } from '@/lib/scene/foliage/shrubs';
import { rolling, smooth } from '@/lib/scene/shapes/rolling';
import { SHIRE_FRAME } from '@/lib/scene/shire/view';
import { closed, points, polyline, ridge, round, washSpan } from '@/lib/scene/sceneGeometry';
import { blooms, hatch } from '@/lib/scene/sceneStrokes';

function land(text: string, seed: number, floor: number) {
  const line = rolling(text, { seed });
  return {
    line,
    body: ridge(line, SHIRE_FRAME),
    edge: polyline(line),
    wash: washSpan(line, floor),
  };
}

const tidy = (text: string) => smooth(points(text)).map(([x, y]) => [round(x), round(y)] as const);

const patch = (...fields: string[]) => fields.map((text) => closed(tidy(text))).join('');

export const horizon = land(
  `-2400,420 -900,404 -500,392 -200,408 80,384 300,398 560,380 800,392 1040,372 1300,392 1600,376
   2000,396 2600,384 4000,400`,
  3001,
  470,
);
export const blueDowns = land(
  `-2400,440 -900,436 -400,424 -60,440 260,424 520,432 760,414 1000,428 1260,416 1600,430 2100,420
   4000,440`,
  3011,
  520,
);
export const roundHill = land(
  `-2400,520 -900,500 -420,470 -160,420 40,372 200,350 340,362 500,414 660,452 860,474 1100,468
   1400,480 1800,476 4000,520`,
  3019,
  640,
);
export const fields = {
  gold: patch(
    '70,424 190,404 300,412 268,446 150,458 62,450 70,424',
    '420,452 540,446 650,470 610,500 470,496 402,478 420,452',
    '-260,494 -120,470 -40,486 -90,520 -230,530 -260,494',
  ),
  fresh: patch(
    '210,372 330,376 408,410 320,404 220,396 210,372',
    '290,452 400,446 390,480 300,496 244,480 290,452',
    '700,482 860,488 980,506 860,524 700,512 700,482',
  ),
  dark: patch(
    '-40,430 50,414 48,452 -20,476 -90,470 -40,430',
    '120,470 236,458 230,496 120,512 60,494 120,470',
    '1000,490 1180,484 1300,506 1120,524 1000,490',
  ),
};
const hedgeKnots = (text: string) => tidy(text);
export const hedgerows = shrubs(
  [
    ...hedgeKnots('-90,476 60,454 150,460 270,448 300,412 420,414'),
    ...hedgeKnots('60,496 120,514 236,498 300,498 398,482 470,498 612,502 700,514'),
    ...hedgeKnots('236,460 246,482 238,500'),
    ...hedgeKnots('860,526 980,508 1120,526 1300,508'),
  ],
  { size: [5, 11], seed: 3023, dabs: 2 },
);
export const cloudShade = blooms(
  { x: -500, y: 400, width: 2100, height: 90 },
  { count: 16, seed: 3037, size: [70, 190] },
);

export const valley = land(
  `-2400,600 -900,576 -400,548 -120,560 140,536 380,556 600,544 820,566 1060,540 1400,520 1900,540
   4000,560`,
  3041,
  900,
);
export const river = closed(
  tidy(
    `820,574 700,584 640,600 690,622 640,646 520,652 440,676 480,700 420,726 330,734 420,742 520,712
     500,684 560,664 690,654 746,622 700,602 760,590 850,580 820,574`,
  ),
);
export const lane = closed(
  tidy(
    `560,866 470,836 420,800 440,768 380,742 300,736 220,716 120,712 20,730 110,722 214,728 290,750
     356,762 392,784 372,812 410,850 500,884 560,866`,
  ),
);
export const meadow = {
  light: blooms(
    { x: -400, y: 590, width: 1300, height: 260 },
    { count: 34, seed: 3049, size: [40, 130] },
  ),
  dark: blooms(
    { x: -400, y: 580, width: 1400, height: 280 },
    { count: 26, seed: 3061, size: [30, 90] },
  ),
  hatch: hatch(
    { x: -500, y: 580, width: 1500, height: 320 },
    { count: 160, seed: 3067, lean: 0.4, length: [4, 11] },
  ),
};
