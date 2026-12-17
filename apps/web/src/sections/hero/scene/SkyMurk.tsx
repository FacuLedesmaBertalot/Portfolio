import { highMurk, lowMurk, SKY } from '@/lib/scene/skyMurk';
import { LAYERS } from '@/lib/scene/mountainScene';
import { Murk } from '@/components/scene/SceneAtmosphere';
import { SceneLayer } from '@/sections/hero/scene/SceneLayer';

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
