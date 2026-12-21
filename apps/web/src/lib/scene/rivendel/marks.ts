import { closed, polyline, round, type Point } from '@/lib/scene/sceneGeometry';

export type FaceTone =
  | 'wall'
  | 'wallShade'
  | 'roof'
  | 'roofShade'
  | 'tile'
  | 'stone'
  | 'stoneShade'
  | 'hollow'
  | 'glow'
  | 'lamp';
export type StrokeTone = 'beam' | 'rib' | 'back' | 'fine' | 'lead' | 'ink';

type Line = readonly Point[];

export type Mark =
  | { kind: 'face'; tone: FaceTone; lines: readonly Line[] }
  | { kind: 'stroke'; tone: StrokeTone; lines: readonly Line[] };

export type Run =
  | { kind: 'face'; key: string; tone: FaceTone; d: string }
  | { kind: 'stroke'; key: string; tone: StrokeTone; d: string };

export interface Building {
  key: string;
  runs: Run[];
}

export const face = (tone: FaceTone, ...lines: Line[]): Mark => ({ kind: 'face', tone, lines });
export const stroke = (tone: StrokeTone, ...lines: Line[]): Mark => ({
  kind: 'stroke',
  tone,
  lines,
});

export const mirror = (marks: readonly Mark[], axis: number): Mark[] =>
  marks.map((mark) => ({
    ...mark,
    lines: mark.lines.map((line) => line.map(([x, y]): Point => [axis * 2 - x, y])),
  }));

const tidy = (line: Line) => line.map(([x, y]): Point => [round(x), round(y)]);

export function building(key: string, marks: readonly Mark[]): Building {
  const runs: Run[] = [];
  marks.forEach((mark, index) => {
    const d = mark.lines
      .map((line) => (mark.kind === 'face' ? closed(tidy(line)) : polyline(tidy(line))))
      .join('');
    const last = runs.at(-1);
    if (last?.kind === mark.kind && last.tone === mark.tone) last.d += d;
    else runs.push({ ...mark, key: `${String(index)}-${mark.tone}`, d });
  });
  return { key, runs };
}
