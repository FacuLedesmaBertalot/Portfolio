import { PIER_X } from '@/lib/scene/minasTirith/tiers';
import type { Point } from '@/lib/scene/sceneGeometry';
import { paths } from '@/lib/scene/stone/carve';

export type FaceTone = 'white' | 'pale' | 'cool' | 'deep' | 'roof' | 'roofShade';
export type Faces = Record<FaceTone, string>;

export interface Face {
  tone: FaceTone;
  line: readonly Point[];
}

const TONES: readonly FaceTone[] = ['white', 'pale', 'cool', 'deep', 'roof', 'roofShade'];

export const isShaded = (x: number) => x < PIER_X;
export const frontTone = (x: number): FaceTone => (isShaded(x) ? 'cool' : 'white');
export const sideTone = (x: number): FaceTone => (isShaded(x) ? 'deep' : 'pale');

export function groupFaces(faces: readonly Face[]): Faces {
  const group = (tone: FaceTone) =>
    paths(faces.filter((face) => face.tone === tone).map(({ line }) => line));
  return Object.fromEntries(TONES.map((tone) => [tone, group(tone)])) as Faces;
}

export interface Box {
  x: number;
  width: number;
  top: number;
  foot: number;
}

export const rect = ({ x, width, top, foot }: Box): Point[] => [
  [x, foot],
  [x, top],
  [x + width, top],
  [x + width, foot],
];

export function battlement({ x, width, top }: Omit<Box, 'foot'>, size = 3): Point[] {
  const count = Math.max(2, Math.round(width / (size * 1.8)));
  const step = width / (count * 2 - 1);
  const teeth = Array.from({ length: count }, (_, index): Point[] => {
    const from = x + index * step * 2;
    return [
      [from, top],
      [from, top - size],
      [from + step, top - size],
      [from + step, top],
    ];
  });
  return [[x, top + size * 0.8], ...teeth.flat(), [x + width, top + size * 0.8]];
}

export function arch({ x, width, top, foot }: Box): Point[] {
  const shoulder = top + width * 0.7;
  return [
    [x, foot],
    [x, shoulder],
    [x + width * 0.2, top + width * 0.22],
    [x + width / 2, top],
    [x + width * 0.8, top + width * 0.22],
    [x + width, shoulder],
    [x + width, foot],
  ];
}
