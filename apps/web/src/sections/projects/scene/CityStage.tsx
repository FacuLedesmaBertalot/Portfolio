import { StageLayer } from '@/components/scene/relay/StageLayer';
import { Clouds, MistBanks, Murk } from '@/components/scene/SceneAtmosphere';
import {
  citySky,
  fieldMist,
  footMist,
  peakClouds,
  slopeWisps,
} from '@/lib/scene/minasTirith/pelennor';
import { CITY_LAYERS, CITY_VIEW } from '@/lib/scene/minasTirith/view';
import { relayAnchor, relayFocus, relayGroup, relayHorizon } from '@/lib/scene/relay/relayAttrs';
import {
  FarRange,
  Foothills,
  Meadow,
  Mindolluin,
  NearSlabs,
  Pelennor,
} from '@/sections/projects/scene/CityLand';
import { CityWalls } from '@/sections/projects/scene/CityWalls';

const STAGE =
  'absolute bottom-0 left-1/2 aspect-[8/5] h-full -translate-x-[56%] lg:-translate-x-1/2';
const ANCHOR = 'absolute top-[64%] left-[56%] size-0';
const HORIZON = 'absolute top-[65%] left-[26%] size-0';
const FOCUS = 'absolute top-[40%] left-[56%] size-0';

function CityScenery() {
  return (
    <div {...relayGroup} className="absolute inset-0">
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.far}>
        <FarRange />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.mountain}>
        <Mindolluin />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.mountain}>
        <Clouds banks={peakClouds} defs="projects" />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.haze}>
        <Clouds banks={slopeWisps} defs="projects" />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.haze}>
        <Foothills />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.haze}>
        <MistBanks banks={footMist} defs="projects" />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.city}>
        <Pelennor />
        <CityWalls />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.mist}>
        <MistBanks banks={fieldMist} defs="projects" />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.meadow}>
        <Meadow />
      </StageLayer>
      <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.near}>
        <NearSlabs />
      </StageLayer>
    </div>
  );
}

export function CityStage() {
  return (
    <div className="relative h-(--city-h) lg:h-full">
      <div className={STAGE}>
        <div {...relayAnchor} className={ANCHOR} />
        <div {...relayHorizon} className={HORIZON} />
        <div {...relayFocus} className={FOCUS} />
        <StageLayer view={CITY_VIEW} relay={CITY_LAYERS.clouds}>
          <Murk banks={citySky} defs="projects" />
        </StageLayer>
        <CityScenery />
      </div>
    </div>
  );
}
