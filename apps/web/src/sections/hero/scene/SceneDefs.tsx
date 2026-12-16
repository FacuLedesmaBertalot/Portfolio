import { Bloom, Wash } from '@/components/scene/SvgGradients';
import {
  farRange,
  midRange,
  RANGE_WASH,
  shadowFace,
  volcano,
  VOLCANO_BASE,
} from '@/lib/scene/mountainScene';
import { SCENE } from '@/lib/scene/sceneGeometry';
import { plain } from '@/lib/scene/sceneGround';

/** Manchas redondas: el resplandor, el humo, las nubes y la niebla. */
function SceneBlooms() {
  return (
    <>
      <Bloom id="hero-crater-glow" className="text-amber-400" core={0.55} />
      <Bloom id="hero-crater-core" className="text-amber-300" core={0.95} />
      <Bloom id="hero-smoke" className="text-cloud-500 dark:text-cloud-400" core={0.8} />
      <Bloom
        id="hero-cloud-lit"
        className="text-cloud-200 dark:text-cloud-800"
        core={0.95}
        hold={0.72}
      />
      <Bloom
        id="hero-cloud-shade"
        className="text-cloud-400 dark:text-cloud-900"
        core={0.8}
        hold={0.66}
      />
      <Bloom id="hero-mist" className="text-cloud-50 dark:text-sky-900" core={0.85} />
      <Bloom
        id="hero-murk-ash"
        className="text-cloud-500 dark:text-cloud-700"
        core={0.72}
        hold={0.5}
      />
      <Bloom
        id="hero-murk-ember"
        className="text-amber-400 dark:text-amber-800"
        core={0.4}
        hold={0.5}
      />
    </>
  );
}

// El tono de la roca al pie, que se entibia hacia el llano.
const WARM_ROCK = 'text-ochre-200 dark:text-ochre-900';

/** Aguadas verticales: cada cadena, de su tono arriba a la bruma abajo. */
function SceneWashes() {
  return (
    <>
      <Wash
        id="hero-haze"
        span={RANGE_WASH.haze}
        stops={[
          [0, 'text-sky-100 dark:text-cloud-900'],
          [0.45, 'text-cloud-50 dark:text-cloud-950', 0.6],
        ]}
      />
      <Wash
        id="hero-far"
        span={RANGE_WASH.far}
        stops={[
          [0, 'text-sky-200 dark:text-cloud-800'],
          [0.35, 'text-sky-100 dark:text-cloud-900'],
          [0.6, 'text-cloud-50 dark:text-cloud-950', 0.5],
        ]}
      />
      <Wash
        id="hero-mid"
        span={RANGE_WASH.mid}
        stops={[
          [0, 'text-cloud-200 dark:text-cloud-800'],
          [0.4, 'text-ochre-100 dark:text-cloud-900'],
        ]}
      />
      <Wash
        id="hero-rock"
        span={RANGE_WASH.rock}
        stops={[
          [0, 'text-cloud-400 dark:text-cloud-800'],
          [0.35, 'text-cloud-300 dark:text-cloud-900'],
          [0.75, WARM_ROCK],
          // Debajo del llano (tapado en reposo) la aguada se desvanece: al alejarse, el pie del
          // volcán se funde con las lomas en vez de cortarse.
          [0.86, WARM_ROCK, 0],
        ]}
      />
      <Wash
        id="hero-plain"
        stops={[
          [0, 'text-ochre-200 dark:text-ochre-900'],
          [0.25, 'text-ochre-300 dark:text-ochre-900'],
          [0.6, 'text-ochre-400 dark:text-ochre-800'],
        ]}
      />
      <Wash
        id="hero-paper"
        stops={[
          [0, 'text-canvas', 0],
          [1, 'text-canvas'],
        ]}
      />
    </>
  );
}

// Un rectángulo que tapa de sobra todo lo que puede llegar a verse de una capa.
const EVERYWHERE = {
  x: -SCENE.width * 5,
  y: -SCENE.height * 5,
  width: SCENE.width * 11,
  height: SCENE.height * 12,
};

/**
 * Los trazos de la roca se desvanecen en el pie del volcán, que en reposo queda debajo del
 * llano. Así, cuando la cámara lo aleja, no termina en un corte recto.
 */
function FootMask() {
  return (
    <>
      <linearGradient
        id="hero-foot-fade"
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2="0"
        y1={VOLCANO_BASE - 40}
        y2={VOLCANO_BASE}
      >
        <stop offset="0" stopColor="white" />
        <stop offset="1" stopColor="black" />
      </linearGradient>
      <mask id="hero-foot-mask" maskUnits="userSpaceOnUse" {...EVERYWHERE}>
        <rect {...EVERYWHERE} fill="url(#hero-foot-fade)" />
      </mask>
    </>
  );
}

/** Recortes: el sombreado y las manchas no se salen de la forma que pintan. */
function SceneClips() {
  return (
    <>
      <clipPath id="hero-far-clip">
        <path d={farRange} />
      </clipPath>
      <clipPath id="hero-plain-clip">
        <path d={plain} />
      </clipPath>
      <clipPath id="hero-mid-clip">
        <path d={midRange} />
      </clipPath>
      <clipPath id="hero-rock-clip">
        <path d={volcano} />
      </clipPath>
      <clipPath id="hero-shade-clip">
        <path d={shadowFace} />
      </clipPath>
      <FootMask />
    </>
  );
}

/**
 * Los degradés y recortes que usan las capas. Va en un `svg` sin tamaño: las referencias
 * `url(#id)` funcionan entre `svg` del mismo documento.
 */
export function SceneDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <SceneBlooms />
        <SceneWashes />
        <SceneClips />
      </defs>
    </svg>
  );
}
