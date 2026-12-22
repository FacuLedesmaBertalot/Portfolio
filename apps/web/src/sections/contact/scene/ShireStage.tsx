import { StageLayer } from '@/components/scene/relay/StageLayer';
import { Clouds, Murk } from '@/components/scene/SceneAtmosphere';
import { relayAnchor, relayFocus, relayGroup, relayHorizon } from '@/lib/scene/relay/relayAttrs';
import { shireClouds, shireSky } from '@/lib/scene/shire/air';
import { blossoms, hillTrees, nearHedge, valleyTrees, whitethorn } from '@/lib/scene/shire/garden';
import { SHIRE_LAYERS, SHIRE_VIEW } from '@/lib/scene/shire/view';
import { Shrubs, Trees } from '@/sections/contact/scene/ShireGrowth';
import { DoorStep, Hearths, Smial } from '@/sections/contact/scene/ShireHome';
import {
  Bank,
  Downs,
  Hill,
  KitchenGarden,
  Terrace,
  Valley,
} from '@/sections/contact/scene/ShireLand';
import { Chimneys, HearthSmoke, Yard } from '@/sections/contact/scene/ShireYard';
import { NEAR_SHRUB, PETAL } from '@/sections/contact/scene/shireTones';

const STAGE =
  'absolute bottom-0 left-1/2 aspect-[8/5] h-full -translate-x-[74%] lg:-translate-x-1/2';
const ANCHOR = 'absolute top-[84%] left-[74%] size-0';
const HORIZON = 'absolute top-[40%] left-[30%] size-0';
const FOCUS = 'absolute top-[69%] left-[74%] size-0';

function BagEnd() {
  return (
    <>
      <Trees trees={hillTrees} />
      <HearthSmoke />
      <Chimneys />
      <Hill />
      <Smial />
      <Terrace />
      <DoorStep />
      <Yard />
      <Bank />
      <Hearths />
    </>
  );
}

function Foreground() {
  return (
    <>
      <Shrubs shrubs={whitethorn} tones={NEAR_SHRUB} />
      <path d={whitethorn.bloom} className={PETAL} />
      <Shrubs shrubs={nearHedge} tones={NEAR_SHRUB} />
      <path d={nearHedge.bloom} className={PETAL} />
    </>
  );
}

export function ShireStage() {
  return (
    <div className="relative h-(--shire-h) lg:h-full">
      <div className={STAGE}>
        <div {...relayAnchor} className={ANCHOR} />
        <div {...relayHorizon} className={HORIZON} />
        <div {...relayFocus} className={FOCUS} />
        <StageLayer view={SHIRE_VIEW} relay={SHIRE_LAYERS.clouds}>
          <Murk banks={shireSky} defs="contact" />
          <Clouds banks={shireClouds} defs="contact" />
        </StageLayer>
        <div {...relayGroup} className="absolute inset-0">
          <StageLayer view={SHIRE_VIEW} relay={SHIRE_LAYERS.downs}>
            <Downs />
          </StageLayer>
          <StageLayer view={SHIRE_VIEW} relay={SHIRE_LAYERS.valley}>
            <Valley />
            <KitchenGarden />
            <Trees trees={valleyTrees} />
            <Trees trees={blossoms} />
          </StageLayer>
          <StageLayer view={SHIRE_VIEW} relay={SHIRE_LAYERS.hill}>
            <BagEnd />
          </StageLayer>
          <StageLayer view={SHIRE_VIEW} relay={SHIRE_LAYERS.near}>
            <Foreground />
          </StageLayer>
        </div>
      </div>
    </div>
  );
}
