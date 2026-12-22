import { StageLayer } from '@/components/scene/relay/StageLayer';
import { Clouds, MistBanks, Murk } from '@/components/scene/SceneAtmosphere';
import { relayAnchor, relayFocus, relayGroup, relayHorizon } from '@/lib/scene/relay/relayAttrs';
import { backMist, poolMist, valeClouds, valeSky } from '@/lib/scene/rivendel/air';
import { bridge } from '@/lib/scene/rivendel/bridge';
import { gorgeBridge } from '@/lib/scene/rivendel/gorgeBridge';
import {
  crestPines,
  farPines,
  forePines,
  housePines,
  ledgePines,
  nearPines,
} from '@/lib/scene/rivendel/groves';
import { bridgeHouse, farHouse, mainHouse } from '@/lib/scene/rivendel/houses';
import { gazebo } from '@/lib/scene/rivendel/pavilion';
import { VALE_LAYERS, VALE_VIEW } from '@/lib/scene/rivendel/view';
import { backFalls, bridgeFalls } from '@/lib/scene/rivendel/water';
import { Buildings, Hearths } from '@/sections/certificates/scene/ValeHouses';
import {
  FarWall,
  GreatWall,
  Hillside,
  NearCliffs,
  Spurs,
} from '@/sections/certificates/scene/ValeLand';
import { BackCrowns, FrontCrowns, PineGrove } from '@/sections/certificates/scene/ValeTrees';
import { Falls } from '@/sections/certificates/scene/ValeWater';

const STAGE =
  'absolute bottom-0 left-1/2 aspect-[8/5] h-full -translate-x-[56%] lg:-translate-x-1/2';
const ANCHOR = 'absolute top-[64%] left-[56%] size-0';
const HORIZON = 'absolute top-[50%] left-[84%] size-0';
const FOCUS = 'absolute top-[44%] left-[56%] size-0';

function Backwoods() {
  return (
    <>
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.wall}>
        <FarWall />
        <PineGrove pines={crestPines} tone="crest" />
        <GreatWall />
      </StageLayer>
      <Falls relay={VALE_LAYERS.wall} falls={backFalls} className="opacity-75" />
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.haze}>
        <MistBanks banks={backMist} defs="certificates" />
      </StageLayer>
    </>
  );
}

function Homestead() {
  return (
    <>
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.vale}>
        <PineGrove pines={ledgePines} tone="ledge" />
        <BackCrowns />
        <Hillside />
        <Buildings buildings={[gorgeBridge, ...farHouse, ...mainHouse]} />
        <PineGrove pines={housePines} tone="house" />
        <FrontCrowns />
        <Buildings buildings={[gazebo]} />
        <Hearths />
      </StageLayer>
      <Falls relay={VALE_LAYERS.vale} falls={bridgeFalls} />
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.vale}>
        <Spurs />
        <Buildings buildings={[bridge, ...bridgeHouse]} />
        <PineGrove pines={farPines} tone="far" />
      </StageLayer>
    </>
  );
}

function Foreground() {
  return (
    <>
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.mist}>
        <MistBanks banks={poolMist} defs="certificates" />
        <rect x="-2400" y="1005" width="6400" height="1100" fill="url(#certificates-abyss)" />
      </StageLayer>
      <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.near}>
        <PineGrove pines={forePines} tone="near" />
        <PineGrove pines={nearPines} tone="near" />
        <NearCliffs />
      </StageLayer>
    </>
  );
}

export function ValeStage() {
  return (
    <div className="relative h-(--vale-h) lg:h-full">
      <div className={STAGE}>
        <div {...relayAnchor} className={ANCHOR} />
        <div {...relayHorizon} className={HORIZON} />
        <div {...relayFocus} className={FOCUS} />
        <StageLayer view={VALE_VIEW} relay={VALE_LAYERS.clouds}>
          <Murk banks={valeSky} defs="certificates" />
          <Clouds banks={valeClouds} defs="certificates" />
        </StageLayer>
        <div {...relayGroup} className="absolute inset-0">
          <Backwoods />
          <Homestead />
          <Foreground />
        </div>
      </div>
    </div>
  );
}
