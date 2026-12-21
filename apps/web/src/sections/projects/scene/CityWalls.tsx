import { courtyard, whiteTower } from '@/lib/scene/minasTirith/citadel';
import { terraces, type Block } from '@/lib/scene/minasTirith/city';
import type { Faces, FaceTone } from '@/lib/scene/minasTirith/faces';
import { gatehouse } from '@/lib/scene/minasTirith/gatehouse';
import { pier } from '@/lib/scene/minasTirith/pier';
import { cx } from '@/lib/ui/cx';
import { CITY_INK, CITY_STONE } from '@/sections/projects/scene/cityTones';

const TONES = Object.keys(CITY_STONE) as FaceTone[];

function FaceSet({ faces, pen = 0.7 }: Readonly<{ faces: Faces; pen?: number }>) {
  return TONES.filter((tone) => faces[tone] !== '').map((tone) => (
    <path
      key={tone}
      d={faces[tone]}
      strokeWidth={pen}
      className={cx(CITY_STONE[tone], CITY_INK.edge)}
    />
  ));
}

function Buildings({ block }: Readonly<{ block: Block }>) {
  return (
    <g>
      <FaceSet faces={block.faces} />
      <path d={block.windows} className={CITY_INK.window} />
    </g>
  );
}

function Citadel() {
  return (
    <g>
      <FaceSet faces={whiteTower.faces} />
      <path d={whiteTower.windows} className={CITY_INK.window} />
      <path d={whiteTower.ribs} fill="none" strokeWidth="0.6" className={CITY_INK.course} />
      <Buildings block={courtyard} />
    </g>
  );
}

function Pier() {
  return (
    <g>
      <path d={pier.shade} strokeWidth="1" className={cx(CITY_STONE.deep, CITY_INK.edge)} />
      <path d={pier.face} strokeWidth="1" className={cx(CITY_STONE.white, CITY_INK.edge)} />
      <path d={pier.facets} className={CITY_INK.facet} />
      <path d={pier.chips} className="fill-cloud-300/70 dark:fill-cloud-700/50" />
      <path d={pier.cracks} fill="none" strokeWidth="0.8" className={CITY_INK.course} />
    </g>
  );
}

function GreatGate() {
  return (
    <g>
      <Buildings block={gatehouse} />
      <path d={gatehouse.door} className={CITY_INK.door} />
      <path d={gatehouse.bars} fill="none" strokeWidth="0.7" className={CITY_INK.bar} />
    </g>
  );
}

export function CityWalls() {
  const last = terraces.length - 1;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Citadel />
      {terraces.map(({ key, back, front, wall, towers }, index) => (
        <g key={key}>
          {index === last && <Pier />}
          <Buildings block={back} />
          <Buildings block={front} />
          <FaceSet faces={wall.faces} pen={0.5} />
          <path d={wall.niches} className={CITY_INK.niche} />
          <path d={wall.courses} fill="none" strokeWidth="0.7" className={CITY_INK.course} />
          <Buildings block={towers} />
        </g>
      ))}
      <GreatGate />
    </g>
  );
}
