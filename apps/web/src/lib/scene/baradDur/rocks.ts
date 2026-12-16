import { paths, picker, shape } from '@/lib/scene/baradDur/model';
import { rubble, type Mass } from '@/lib/scene/baradDur/rubble';
import { num, points, type Point } from '@/lib/scene/sceneGeometry';

// La roca de la miniatura (unidades del modelo), picada en bloques (ver `rubble`): las masas que
// trepan en diagonal por la parte baja de la aguja, los riscos a los costados de la fortaleza y
// el borde de roca donde se apoya todo, con su cara de frente en estratos.

const SPIRE_BLOCKS = [9, 19] as const;
const CLIFF_BLOCKS = [11, 24] as const;

const rock = (outline: readonly Point[], size: Mass['size'], seed: number): Mass => ({
  outline,
  size,
  seed,
});

/**
 * Las masas sobre la aguja: la columna de la izquierda, la gran laja en diagonal que sube hacia la
 * derecha, un saliente a la derecha y el faldón de roca que la abraza por encima de la fortaleza.
 */
export const spireRocks = rubble([
  rock(
    points(
      `244,860 246,820 250,780 256,740 262,700 268,676 282,664 298,670 304,700 300,740 294,790 290,830 282,862`,
    ),
    SPIRE_BLOCKS,
    701,
  ),
  rock(
    points(
      `288,790 298,752 318,724 340,700 364,678 386,658 404,648 414,660 404,684 384,706 360,730 338,752 318,776 304,796`,
    ),
    SPIRE_BLOCKS,
    709,
  ),
  rock(points(`404,770 410,740 424,712 440,700 448,716 446,748 432,772`), SPIRE_BLOCKS, 713),
  rock(
    points(
      `276,904 282,870 292,840 306,812 326,792 350,784 372,790 386,806 392,830 384,858 370,880 350,900 316,906`,
    ),
    SPIRE_BLOCKS,
    719,
  ),
  rock(
    points(
      `380,904 386,872 398,846 414,826 436,814 458,816 474,832 482,856 478,882 460,900 420,908`,
    ),
    SPIRE_BLOCKS,
    727,
  ),
  rock(points(`226,906 230,880 240,858 256,846 274,852 286,872 282,902`), SPIRE_BLOCKS, 733),
]);

/** Los riscos a los costados de la fortaleza: lejos, a la izquierda, y bajos, a la derecha. */
export const cliffs = rubble([
  rock(
    points(
      `108,1012 112,980 118,944 124,912 134,886 150,870 170,864 188,868 200,880 196,910 190,950 184,990 176,1014`,
    ),
    CLIFF_BLOCKS,
    739,
  ),
  rock(
    points(
      `16,1092 20,1056 26,1024 36,1000 50,982 68,968 90,972 110,986 128,1002 142,1030 150,1060 150,1092`,
    ),
    CLIFF_BLOCKS,
    743,
  ),
  rock(
    points(`498,1012 504,990 520,970 544,958 570,962 588,980 594,1004 584,1020`),
    CLIFF_BLOCKS,
    751,
  ),
  rock(
    points(
      `546,1092 552,1056 562,1024 584,1006 612,996 640,994 660,1004 672,1024 678,1054 672,1092`,
    ),
    CLIFF_BLOCKS,
    757,
  ),
]);

/** El borde de roca del frente: una laja ancha con el canto de arriba con luz. */
const RIM_FACE: readonly Point[] = [
  [22, 1086],
  [120, 1080],
  [250, 1084],
  [365, 1079],
  [480, 1083],
  [600, 1078],
  [666, 1086],
  [672, 1108],
  [654, 1126],
  [40, 1127],
  [20, 1110],
];

/** La laja del borde, el canto con luz y los estratos de la cara de frente. */
export const rim = (() => {
  const pick = picker(761);
  const strata = Array.from({ length: 9 }, () => {
    const y = pick(1090, 1116);
    const from = pick(26, 560);
    const to = from + pick(40, 160);
    return `M${num(from)} ${num(y)}Q${num((from + to) / 2)} ${num(y + pick(-2, 2))} ${num(to)} ${num(y)}`;
  }).join('');
  const lip = shape(
    [
      ...RIM_FACE.slice(0, 7),
      [666, 1095],
      [480, 1093],
      [365, 1089],
      [250, 1094],
      [120, 1090],
      [22, 1095],
    ],
    763,
    0.8,
  );
  return { face: paths([shape(RIM_FACE, 767, 1.5)]), lip: paths([lip]), strata };
})();
