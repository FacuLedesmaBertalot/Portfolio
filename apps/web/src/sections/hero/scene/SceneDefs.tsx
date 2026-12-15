import { Bloom, Wash } from '@/components/scene/SvgGradients';
import { farRange, midRange, shadowFace, volcano } from '@/lib/scene/mountainScene';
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

/** Aguadas verticales: cada cadena, de su tono arriba a la bruma abajo. */
function SceneWashes() {
  return (
    <>
      <Wash
        id="hero-haze"
        stops={[
          [0, 'text-sky-100 dark:text-cloud-900'],
          [0.45, 'text-cloud-50 dark:text-cloud-950', 0.6],
        ]}
      />
      <Wash
        id="hero-far"
        stops={[
          [0, 'text-sky-200 dark:text-cloud-800'],
          [0.35, 'text-sky-100 dark:text-cloud-900'],
          [0.6, 'text-cloud-50 dark:text-cloud-950', 0.5],
        ]}
      />
      <Wash
        id="hero-mid"
        stops={[
          [0, 'text-cloud-200 dark:text-cloud-800'],
          [0.4, 'text-ochre-100 dark:text-cloud-900'],
        ]}
      />
      <Wash
        id="hero-rock"
        stops={[
          [0, 'text-cloud-400 dark:text-cloud-800'],
          [0.35, 'text-cloud-300 dark:text-cloud-900'],
          [0.75, 'text-ochre-200 dark:text-ochre-900'],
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
