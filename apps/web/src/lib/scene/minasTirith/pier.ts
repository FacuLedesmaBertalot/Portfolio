import { closed, points, polyline, roughen, type Point } from '@/lib/scene/sceneGeometry';
import { shards } from '@/lib/scene/sceneStrokes';
import { picker } from '@/lib/scene/stone/carve';

const rough = (text: string, amplitude: number, seed: number) =>
  roughen(points(text), { depth: 3, amplitude, seed });

const outer = rough('824,244 817,300 814,372 806,450 804,530 794,630', 8, 1301);
const edge = rough('846,232 839,300 836,380 829,460 826,540 817,638', 8, 1303);
const inner = rough('914,266 908,324 897,396 887,466 875,546 864,634', 10, 1307);
const brow = rough('846,232 866,240 880,252 898,250 914,266', 7, 1309);

function cracks(): string {
  const pick = picker(1319);
  return Array.from({ length: 30 }, () => {
    const down = pick(0, 1);
    const across = pick(0.08, 0.94);
    const y = 258 + down * 350;
    const left = 842 - down * 18;
    const right = 910 - down * 50;
    const x = left + across * (right - left);
    const length = pick(12, 54);
    const line: Point[] = [
      [x, y],
      [x - length * 0.1, Math.min(626, y + length)],
    ];
    return polyline(roughen(line, { depth: 3, amplitude: 7, seed: Math.floor(pick(1, 9999)) }));
  }).join('');
}

const facet = (text: string, seed: number) =>
  closed(roughen([...points(text), points(text)[0]], { depth: 3, amplitude: 6, seed }));

export const pier = {
  facets: [
    facet('880,252 914,266 908,330 892,392 884,350 890,300', 1327),
    facet('850,300 864,350 856,420 838,470 834,400 842,360', 1361),
    facet('890,404 888,462 874,530 862,500 872,440', 1367),
    facet('842,480 854,540 846,632 820,636 830,560', 1373),
  ].join(''),
  face: closed([...brow, ...inner, ...[...edge].reverse()]),
  shade: closed([...outer, ...[...edge].reverse()]),
  cracks: cracks(),
  chips: shards(
    { x: 832, y: 262, width: 58, height: 340 },
    { count: 60, seed: 1321, size: [4, 15] },
  ),
  edge: polyline(edge),
};
