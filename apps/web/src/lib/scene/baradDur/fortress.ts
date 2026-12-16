import { paths, picker, shape } from '@/lib/scene/baradDur/model';
import { masonry } from '@/lib/scene/baradDur/piers';
import { num, polyline, type Point } from '@/lib/scene/sceneGeometry';

// El pie de la torre (unidades del modelo): las dos torrecillas sueltas, con cielo entre ellas y
// la aguja, y la fortaleza, con su cuerpo almenado al centro y la hilera de contrafuertes con
// remates en punta y portales oscuros al frente.

interface Turret {
  x: number;
  half: number;
  top: number;
  bottom: number;
  seed: number;
}

// La izquierda, más alta; la derecha, más baja y un poco más gruesa.
const TURRETS: readonly Turret[] = [
  { x: 199, half: 16, top: 742, bottom: 1000, seed: 601 },
  { x: 505, half: 15, top: 815, bottom: 1000, seed: 607 },
];

/** Una torrecilla: la corona de púas, más ancha que el fuste, y el fuste con anillos. */
function turret({ x, half, top, bottom, seed }: Turret) {
  const pick = picker(seed);
  const wide = half + 5;
  const spikes = [-1, -0.5, 0, 0.5, 1].flatMap((at): Point[] => {
    const center = x + at * (wide - 2);
    return [
      [center - 2.5, top + 12],
      [center, top - pick(0, 8) - (at === 0 ? 4 : 0)],
      [center + 2.5, top + 12],
    ];
  });
  const outline = shape(
    [
      [x - half, bottom],
      [x - half, top + 42],
      [x - wide, top + 34],
      [x - wide, top + 12],
      ...spikes,
      [x + wide, top + 12],
      [x + wide, top + 34],
      [x + half, top + 42],
      [x + half, bottom],
    ],
    seed,
    0.8,
  );
  const rings = Array.from({ length: 9 }, (_, index) => {
    const y = top + 50 + index * pick(17, 24);
    return `M${num(x - half)} ${num(y)}H${num(x + half)}`;
  }).join('');
  const slits = paths(
    [top + 20, top + 64, top + 118].map((y): Point[] => [
      [x - 1.6, y + 11],
      [x - 1.6, y + 2],
      [x, y],
      [x + 1.6, y + 2],
      [x + 1.6, y + 11],
    ]),
  );
  const light = `M${num(x - half + 1)} ${num(top + 44)}V${num(bottom)}M${num(x - wide + 1)} ${num(top + 14)}V${num(top + 34)}`;
  const shade = paths([
    [
      [x + half * 0.25, top + 12],
      [x + wide, top + 12],
      [x + wide, top + 34],
      [x + half, top + 42],
      [x + half, bottom],
      [x + half * 0.25, bottom],
    ],
  ]);
  return { outline: paths([outline]), rings, slits, light, shade };
}

const [left, right] = TURRETS.map(turret);

/** Las dos torrecillas, juntas en un `path` por cómo se pinta cada parte. */
export const turrets = {
  outline: left.outline + right.outline,
  rings: left.rings + right.rings,
  slits: left.slits + right.slits,
  light: left.light + right.light,
  shade: left.shade + right.shade,
};

/** La masa de la fortaleza: el cuerpo almenado al centro y las alas bajas a los costados. */
const WALLS: readonly Point[] = [
  [138, 1084],
  [140, 1004],
  [168, 994],
  [226, 990],
  [228, 928],
  [252, 920],
  [280, 922],
  [282, 906],
  ...Array.from({ length: 17 }, (_, index): Point[] => {
    const x = 284 + index * 10;
    return [
      [x, 900],
      [x + 5, 900],
      [x + 5, 906],
      [x + 10, 906],
    ];
  }).flat(),
  [452, 906],
  [454, 922],
  [480, 920],
  [506, 928],
  [506, 990],
  [548, 996],
  [560, 1006],
  [562, 1084],
];

export const fortressWalls = paths([shape(WALLS, 611, 0.8)]);

/** Los pilares del cuerpo y de las alas, recortados a la muralla. */
export const fortressMasonry = masonry([
  { top: 908, bottom: 1000, left: 282, right: 454, width: [5, 9], spires: 0.15, seed: 613 },
  { top: 930, bottom: 1000, left: 228, right: 282, width: [5, 9], spires: 0.2, seed: 617 },
  { top: 930, bottom: 1000, left: 454, right: 506, width: [5, 9], spires: 0.2, seed: 619 },
  { top: 1004, bottom: 1084, left: 140, right: 562, width: [6, 10], spires: 0.1, seed: 631 },
]);

/**
 * La hilera del frente: contrafuertes con remate en punta a distintas alturas y, entre ellos,
 * portales con el arco en punta y aguilones con el filo de la izquierda con luz.
 */
function frontRow() {
  const pick = picker(641);
  const bays = Array.from({ length: 11 }, (_, index) => 152 + index * 39.6 + pick(-4, 4));
  const buttresses = bays.map((x): Point[] => {
    const tip = 950 + pick(0, 36);
    const half = pick(4, 6.5);
    return [
      [x - half, 1080],
      [x - half, 1000],
      [x - half + 2, tip + 14],
      [x, tip],
      [x + half - 2, tip + 14],
      [x + half, 1000],
      [x + half, 1080],
    ];
  });
  const bayCenters = bays.slice(0, -1).map((x) => x + 19.8);
  const gables = bayCenters.map((x): Point[] => [
    [x - 13, 1014],
    [x + pick(-3, 3), 986 - pick(0, 14)],
    [x + 13, 1014],
  ]);
  const portals = bayCenters.map((x): Point[] => {
    const top = pick(1030, 1050);
    const half = pick(5, 8);
    return [
      [x - half, 1078],
      [x - half, top + 12],
      [x, top],
      [x + half, top + 12],
      [x + half, 1078],
    ];
  });
  const edge = (points: readonly Point[]) => polyline(points.map(([x, y]): Point => [x + 0.6, y]));
  const lights = [
    ...buttresses.map((form) => edge(form.slice(0, 4))),
    ...gables.map((form) => edge(form.slice(0, 2))),
  ].join('');
  return { buttresses: paths(buttresses), gables: paths(gables), portals: paths(portals), lights };
}

export const fortressFront = frontRow();

/** La puerta: un escudo chico de luz ámbar en el medio del borde de roca. */
export const gate = paths([
  [
    [359, 1078],
    [372, 1078],
    [372, 1088],
    [365.5, 1096],
    [359, 1088],
  ],
]);
export const GATE: Point = [365.5, 1086];
