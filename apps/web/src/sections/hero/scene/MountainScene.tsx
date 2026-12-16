import {
  farBlooms,
  farRange,
  hazeRange,
  LAYERS,
  midHatch,
  midRange,
  VOLCANO_FOOT,
} from '@/lib/scene/mountainScene';
import { relayAnchor } from '@/lib/scene/relay/relayAttrs';
import { farMist, flankClouds, lowMist, peakClouds, skyClouds } from '@/lib/scene/sceneAtmosphere';
import { Clouds, Mist } from '@/components/scene/SceneAtmosphere';
import { SceneDefs } from '@/sections/hero/scene/SceneDefs';
import { SceneGround } from '@/sections/hero/scene/SceneGround';
import { SceneLayer } from '@/sections/hero/scene/SceneLayer';
import { VolcanoBody } from '@/sections/hero/scene/VolcanoBody';
import {
  CraterGlow,
  Embers,
  HorizonGlow,
  LavaVeins,
  Smoke,
} from '@/sections/hero/scene/VolcanoEffects';

// Se ancla abajo. Por debajo de `lg` ocupa `--scene-h` (la define el Hero, que reserva ese mismo
// alto abajo para que el texto nunca quede sobre las montañas) y se dibuja entera, corrida para que
// el volcán quede a la vista. Desde `lg` llena el ancho, recorta los costados y sube al 54 %.
const BOX =
  'absolute bottom-0 left-[65%] aspect-[3/1] h-(--scene-h) w-auto -translate-x-[69%] [--smoke-rise:-110px] lg:inset-x-0 lg:left-0 lg:aspect-auto lg:h-[54%] lg:w-full lg:translate-x-0 lg:[--smoke-rise:-230px]';

/**
 * El paisaje, de atrás hacia adelante, con perspectiva atmosférica: lo lejano es pálido, frío y
 * sin detalle; lo cercano, cálido, contrastado y con trazos. Nubes altas, las cadenas lejanas,
 * la niebla que las envuelve, las lomas del medio, el volcán (con su resplandor detrás y la lava,
 * el humo y los jirones delante) y la llanura de pasto. Las capas estáticas (roca, pasto) no
 * comparten `svg` con nada animado, así nunca se vuelven a dibujar.
 */
export function MountainScene() {
  return (
    <div className={BOX}>
      <SceneDefs />
      <SceneLayer layer={LAYERS.sky}>
        <HorizonGlow />
        <Clouds banks={skyClouds} />
      </SceneLayer>
      <SceneLayer layer={LAYERS.far}>
        <path d={hazeRange} fill="url(#hero-haze)" />
        <path d={farRange} fill="url(#hero-far)" />
        <path
          d={farBlooms}
          clipPath="url(#hero-far-clip)"
          className="fill-sky-300/25 dark:fill-cloud-950/30"
        />
      </SceneLayer>
      <SceneLayer layer={LAYERS.mistFar}>
        <Mist bands={farMist} />
        <Clouds banks={peakClouds} />
      </SceneLayer>
      <SceneLayer layer={LAYERS.mid}>
        <path d={midRange} fill="url(#hero-mid)" />
        <path
          d={midHatch}
          clipPath="url(#hero-mid-clip)"
          fill="none"
          strokeWidth="0.8"
          strokeLinecap="round"
          className="stroke-cloud-500/20 dark:stroke-cloud-700/40"
        />
      </SceneLayer>
      <SceneLayer layer={LAYERS.volcano}>
        <CraterGlow />
      </SceneLayer>
      <SceneLayer layer={LAYERS.volcano}>
        <VolcanoBody />
        <circle {...relayAnchor} cx={VOLCANO_FOOT.x} cy={VOLCANO_FOOT.y} r="1" fill="none" />
      </SceneLayer>
      <SceneLayer layer={LAYERS.volcano}>
        <Mist bands={lowMist} />
        <LavaVeins />
        <Smoke />
        <Embers />
        <Clouds banks={flankClouds} />
      </SceneLayer>
      <SceneLayer layer={LAYERS.ground}>
        <SceneGround />
      </SceneLayer>
    </div>
  );
}
