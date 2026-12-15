import { highMurk, lowMurk, SKY } from '@/lib/scene/skyMurk';
import { LAYERS } from '@/lib/scene/mountainScene';
import { Murk } from '@/sections/hero/scene/SceneAtmosphere';
import { SceneLayer } from '@/sections/hero/scene/SceneLayer';

/**
 * El cielo de Mordor: dos mantos de ceniza que cubren todo el Hero, por detrás del paisaje. Van
 * en `svg` propios y con la profundidad de lo más lejano, así que con el cursor y el scroll se
 * mueven menos que cualquier montaña.
 */
export function SkyMurk() {
  return (
    <>
      <SceneLayer layer={LAYERS.murkHigh} view={SKY}>
        <Murk banks={highMurk} />
      </SceneLayer>
      <SceneLayer layer={LAYERS.murkLow} view={SKY}>
        <Murk banks={lowMurk} />
      </SceneLayer>
    </>
  );
}
