import { Mist, Murk } from '@/components/scene/SceneAtmosphere';
import {
  cragGullies,
  cragHatch,
  crags,
  farBlooms,
  farMist,
  farRange,
  footMist,
  plateau,
  plateauStreaks,
  towerMurk,
} from '@/lib/scene/gorgoroth';

/** El cielo: el manto de ceniza, apenas teñido de brasa a la altura del Ojo. */
export function TowerSky() {
  return <Murk banks={towerMurk} defs="about" />;
}

/** La cadena lejana, pálida y lisa, con la niebla que tapa su base. */
export function FarRange() {
  return (
    <g>
      <path d={farRange} fill="url(#about-far)" />
      <path
        d={farBlooms}
        clipPath="url(#about-far-clip)"
        className="fill-sky-300/20 dark:fill-cloud-950/30"
      />
      <Mist bands={farMist} defs="about" />
    </g>
  );
}

/** La meseta donde se apoya la torre: va con ella, detrás de los cimientos. */
export function Plateau() {
  return (
    <g>
      <path d={plateau} fill="url(#about-plateau)" />
      <path
        d={plateauStreaks}
        fill="none"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="stroke-cloud-500/25 dark:stroke-cloud-950/40"
      />
    </g>
  );
}

/** El primer plano: niebla al pie de la torre y, delante, los peñascos oscuros con trazos. */
export function NearGround() {
  return (
    <g>
      <Mist bands={footMist} defs="about" />
      <path d={crags} fill="url(#about-crag)" />
      <g clipPath="url(#about-crag-clip)" fill="none" strokeLinecap="round">
        <path
          d={cragHatch}
          strokeWidth="1"
          className="stroke-cloud-900/35 dark:stroke-cloud-700/25"
        />
        <path
          d={cragGullies}
          strokeWidth="1.2"
          className="stroke-cloud-900/50 dark:stroke-cloud-700/35"
        />
      </g>
      <path
        d={crags}
        fill="none"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="stroke-cloud-900/60 dark:stroke-cloud-600/35"
      />
    </g>
  );
}
