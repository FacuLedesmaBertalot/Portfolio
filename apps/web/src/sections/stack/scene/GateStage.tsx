import type { ReactNode } from 'react';
import { Clouds, Mist, Murk } from '@/components/scene/SceneAtmosphere';
import { RockHeap } from '@/components/scene/stone/RockHeap';
import { Container } from '@/components/ui/Container';
import { cliff, scree } from '@/lib/scene/blackGate/crags';
import { hillHaze, passMurk, valleyMist, valleyWisps } from '@/lib/scene/blackGate/pass';
import { farTooth, greatTooth } from '@/lib/scene/blackGate/tooth';
import { GATE_LAYERS, GATE_VIEW } from '@/lib/scene/blackGate/view';
import {
  relayAnchor,
  relayFocus,
  relayGroup,
  relayHorizon,
  relayProps,
  type RelayKind,
} from '@/lib/scene/relay/relayAttrs';
import { Hills, NearRocks, Plain } from '@/sections/stack/scene/GateLand';
import { GateTower } from '@/sections/stack/scene/GateTower';
import { GateWall } from '@/sections/stack/scene/GateWall';
import { CLIFF_ROCK } from '@/sections/stack/scene/gateTones';

function GateLayer({ relay, children }: Readonly<{ relay: RelayKind; children: ReactNode }>) {
  return (
    <svg
      aria-hidden="true"
      {...relayProps(relay)}
      viewBox={`0 0 ${String(GATE_VIEW.width)} ${String(GATE_VIEW.height)}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 size-full overflow-visible"
    >
      {children}
    </svg>
  );
}

const STAGE =
  'absolute bottom-0 left-1/2 aspect-square h-full -translate-x-1/2 lg:h-[min(100%,60rem)]';
const ANCHOR = 'absolute top-[60%] left-[34%] size-0';
const HORIZON = 'absolute top-[49%] left-[38%] size-0';
const FOCUS = 'absolute top-[40%] left-1/2 size-0';

function GateScenery() {
  return (
    <div {...relayGroup} className="absolute inset-0">
      <GateLayer relay={GATE_LAYERS.hills}>
        <Hills />
      </GateLayer>
      <GateLayer relay={GATE_LAYERS.haze}>
        <Mist bands={hillHaze} defs="stack" />
      </GateLayer>
      <GateLayer relay={GATE_LAYERS.wall}>
        <Plain />
        <GateWall />
        <GateTower tower={farTooth} pen={0.5} />
        <GateTower tower={greatTooth} />
      </GateLayer>
      <GateLayer relay={GATE_LAYERS.cliff}>
        <RockHeap blocks={cliff} tones={CLIFF_ROCK} />
        <RockHeap blocks={scree} tones={CLIFF_ROCK} pen={0.8} />
      </GateLayer>
      <GateLayer relay={GATE_LAYERS.mist}>
        <Mist bands={valleyMist} defs="stack" />
        <Clouds banks={valleyWisps} defs="stack" />
      </GateLayer>
      <GateLayer relay={GATE_LAYERS.near}>
        <NearRocks />
      </GateLayer>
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
            <GateLayer relay={GATE_LAYERS.sky}>
              <Murk banks={passMurk} defs="stack" />
            </GateLayer>
            <GateScenery />
          </div>
        </div>
      </Container>
    </div>
  );
}
