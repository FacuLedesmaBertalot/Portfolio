import { StageLayer } from '@/components/scene/relay/StageLayer';
import { Clouds, MistBanks, Murk } from '@/components/scene/SceneAtmosphere';
import { RockHeap } from '@/components/scene/stone/RockHeap';
import { Container } from '@/components/ui/Container';
import { cliff, cliffRun, scree } from '@/lib/scene/blackGate/crags';
import { hillHaze, passMurk, valleyMist, valleyWisps } from '@/lib/scene/blackGate/pass';
import { farTooth, greatTooth } from '@/lib/scene/blackGate/tooth';
import { GATE_LAYERS, GATE_VIEW } from '@/lib/scene/blackGate/view';
import { relayAnchor, relayFocus, relayGroup, relayHorizon } from '@/lib/scene/relay/relayAttrs';
import { Hills, NearRocks, Plain } from '@/sections/stack/scene/GateLand';
import { GateTower } from '@/sections/stack/scene/GateTower';
import { GateWall } from '@/sections/stack/scene/GateWall';
import { CLIFF_ROCK } from '@/sections/stack/scene/gateTones';

const STAGE =
  'absolute bottom-0 left-1/2 aspect-square h-full -translate-x-1/2 lg:h-[min(100%,60rem)]';
const ANCHOR = 'absolute top-[60%] left-[34%] size-0';
const HORIZON = 'absolute top-[49%] left-[38%] size-0';
const FOCUS = 'absolute top-[40%] left-1/2 size-0';

function GateScenery() {
  return (
    <div {...relayGroup} className="absolute inset-0">
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.hills}>
        <Hills />
      </StageLayer>
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.haze}>
        <MistBanks banks={hillHaze} defs="stack" />
      </StageLayer>
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.wall}>
        <Plain />
        <GateWall />
        <GateTower tower={farTooth} pen={0.5} />
        <GateTower tower={greatTooth} />
      </StageLayer>
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.cliff}>
        <RockHeap blocks={cliffRun} tones={CLIFF_ROCK} />
        <RockHeap blocks={cliff} tones={CLIFF_ROCK} />
        <RockHeap blocks={scree} tones={CLIFF_ROCK} pen={0.8} />
      </StageLayer>
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.mist}>
        <MistBanks banks={valleyMist} defs="stack" />
        <Clouds banks={valleyWisps} defs="stack" />
      </StageLayer>
      <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.near}>
        <NearRocks />
      </StageLayer>
    </div>
  );
}

export function GateStage() {
  return (
    <div className="relative h-(--gate-h) lg:h-full">
      <Container className="h-full">
        <div className="relative h-full lg:w-2/5">
          <div className={STAGE}>
            <div {...relayAnchor} className={ANCHOR} />
            <div {...relayHorizon} className={HORIZON} />
            <div {...relayFocus} className={FOCUS} />
            <StageLayer view={GATE_VIEW} relay={GATE_LAYERS.sky}>
              <Murk banks={passMurk} defs="stack" />
            </StageLayer>
            <GateScenery />
          </div>
        </div>
      </Container>
    </div>
  );
}
