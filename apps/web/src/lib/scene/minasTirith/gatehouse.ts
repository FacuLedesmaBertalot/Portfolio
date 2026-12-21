import { arch, groupFaces } from '@/lib/scene/minasTirith/faces';
import { tower } from '@/lib/scene/minasTirith/towers';
import { polyline } from '@/lib/scene/sceneGeometry';
import { paths } from '@/lib/scene/stone/carve';

const DOOR = { x: 781, width: 18, top: 632, foot: 667 } as const;

const towers = [
  tower({ x: 772, width: 36, top: 616, foot: 667, crown: 'battlement' }),
  tower({ x: 758, width: 19, top: 594, foot: 669, crown: 'battlement', flare: 2.4 }),
  tower({ x: 803, width: 19, top: 594, foot: 669, crown: 'battlement', flare: 2.4 }),
];

const bars = [0.25, 0.5, 0.75].map((share) =>
  polyline([
    [DOOR.x + DOOR.width * share, DOOR.top + 5],
    [DOOR.x + DOOR.width * share, DOOR.foot],
  ]),
);

export const gatehouse = {
  faces: groupFaces(towers.flatMap(({ faces }) => faces)),
  windows: paths(towers.slice(1).flatMap(({ windows }) => windows)),
  door: paths([arch(DOOR)]),
  bars: bars.join(''),
};
