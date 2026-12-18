import { polyline, type Point } from '@/lib/scene/sceneGeometry';
import { paths, picker, type Pick } from '@/lib/scene/stone/carve';

interface ToothSite {
  x: number;
  top: number;
  bottom: number;
  half: number;
  seed: number;
}

type Span = readonly [from: number, to: number];
type Place = (across: number, down: number) => Point;

const PROFILE: readonly Point[] = [
  [0, 0.6],
  [0.045, 0.6],
  [0.052, 0.68],
  [0.072, 0.68],
  [0.08, 0.58],
  [0.135, 0.44],
  [0.385, 0.48],
  [0.4, 0.58],
  [0.425, 0.66],
  [0.44, 0.62],
  [0.69, 0.68],
  [0.7, 0.78],
  [0.72, 0.8],
  [0.73, 0.75],
  [0.95, 0.84],
  [1, 1],
];

const LIT_EDGE = -0.42;
const DARK_EDGE = 0.44;

interface Tier {
  down: Span;
  across: readonly Span[];
}

const NICHES: readonly Tier[] = [
  {
    down: [0.165, 0.37],
    across: [
      [-0.84, -0.58],
      [-0.3, -0.04],
      [0.06, 0.32],
      [0.6, 0.84],
    ],
  },
  {
    down: [0.47, 0.67],
    across: [
      [-0.86, -0.56],
      [-0.32, -0.04],
      [0.06, 0.34],
      [0.58, 0.86],
    ],
  },
  {
    down: [0.765, 0.94],
    across: [
      [-0.9, -0.74],
      [-0.66, -0.5],
      [-0.34, -0.12],
      [-0.06, 0.14],
      [0.2, 0.38],
      [0.52, 0.68],
      [0.76, 0.9],
    ],
  },
];

const COURSES = [0.05, 0.076, 0.135, 0.15, 0.4, 0.44, 0.455, 0.7, 0.73, 0.745, 0.95] as const;
const BOW = 0.012;

function widthAt(down: number): number {
  const next = PROFILE.findIndex(([at]) => at >= down);
  if (next <= 0) return PROFILE[0][1];
  const [from, a] = PROFILE[next - 1];
  const [to, b] = PROFILE[next];
  return a + ((b - a) * (down - from)) / (to - from);
}

function placer({ x, top, bottom, half }: ToothSite): Place {
  const height = bottom - top;
  return (across, down) => [
    x + across * widthAt(down) * half,
    top + (down + BOW * (1 - across * across)) * height,
  ];
}

const column = (at: Place, across: number) => PROFILE.map(([down]) => at(across, down));

const strip = (at: Place, [from, to]: Span): Point[] => [
  ...column(at, from),
  ...column(at, to).reverse(),
];

function spike(at: Place, across: number, [down, rise]: Span): Point[] {
  const half = 0.085;
  return [
    at(across - half, down),
    at(across - half * 0.8, down - rise * 0.45),
    at(across, down - rise),
    at(across + half * 0.8, down - rise * 0.45),
    at(across + half, down),
  ];
}

function niche(at: Place, [from, to]: Span, [top, bottom]: Span): Point[] {
  const shoulder = top + (to - from) * 0.1;
  return [
    at(from, bottom),
    at(from, shoulder),
    at((from + to) / 2, top),
    at(to, shoulder),
    at(to, bottom),
  ];
}

function arrowSlits(at: Place, pick: Pick): Point[][] {
  return NICHES.flatMap(({ down: [top, bottom], across }) =>
    across.flatMap(([from, to]) => {
      if (pick(0, 1) > 0.45) return [];
      const center = (from + to) / 2;
      const start = pick(top + 0.04, bottom - 0.05);
      return [niche(at, [center - 0.035, center + 0.035], [start, start + 0.022])];
    }),
  );
}

function joints(at: Place, pick: Pick): string {
  return Array.from({ length: 90 }, () => {
    const down = pick(0.14, 0.99);
    const across = pick(-0.96, 0.86);
    return polyline([at(across, down), at(across + pick(0.05, 0.16), down)]);
  }).join('');
}

export interface Tooth {
  body: string;
  lit: string;
  dark: string;
  spikes: string;
  hollows: string;
  jambs: string;
  slits: string;
  courses: string;
  ribs: string;
  joints: string;
}

function tooth(site: ToothSite): Tooth {
  const at = placer(site);
  const pick = picker(site.seed);
  const crown = [-0.9, -0.5, -0.08, 0.36, 0.72, 0.94].map((across) =>
    spike(at, across, [0.004, pick(0.05, 0.068)]),
  );
  const pinnacles = [-0.94, LIT_EDGE, DARK_EDGE, 0.94].map((across) =>
    spike(at, across, [0.43, 0.05]),
  );
  const hollows = NICHES.flatMap(({ down, across }) => across.map((span) => niche(at, span, down)));
  const courses = COURSES.map((down) =>
    polyline([-1, LIT_EDGE, 0, DARK_EDGE, 1].map((across) => at(across, down))),
  );
  return {
    body: paths([
      [...column(at, -1), at(LIT_EDGE, 1), at(DARK_EDGE, 1), ...column(at, 1).reverse()],
    ]),
    lit: paths([strip(at, [-1, LIT_EDGE])]),
    dark: paths([strip(at, [DARK_EDGE, 1])]),
    spikes: paths([...crown, ...pinnacles]),
    hollows: paths(hollows),
    jambs: hollows.map((form) => polyline(form.slice(2))).join(''),
    slits: paths(arrowSlits(at, pick)),
    courses: courses.join(''),
    ribs: polyline(column(at, LIT_EDGE)) + polyline(column(at, DARK_EDGE)),
    joints: joints(at, pick),
  };
}

export const greatTooth = tooth({ x: 575, top: 196, bottom: 716, half: 66, seed: 811 });
export const farTooth = tooth({ x: 212, top: 392, bottom: 566, half: 23, seed: 821 });
