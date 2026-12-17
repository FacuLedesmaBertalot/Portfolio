import type { ReactNode } from 'react';
import { Clouds } from '@/components/scene/SceneAtmosphere';
import { Container } from '@/components/ui/Container';
import { TOWER_LAYERS, TOWER_VIEW, towerWisps } from '@/lib/scene/gorgoroth';
import {
  relayAnchor,
  relayFocus,
  relayGroup,
  relayHorizon,
  relayProps,
  type RelayKind,
} from '@/lib/scene/relay/relayAttrs';
import { EyeOfFire } from '@/sections/about/scene/EyeOfFire';
import { TowerBase } from '@/sections/about/scene/TowerBase';
import { TowerBody } from '@/sections/about/scene/TowerBody';
import { FarRange, NearGround, Plateau, TowerSky } from '@/sections/about/scene/TowerLand';

function TowerLayer({ relay, children }: Readonly<{ relay: RelayKind; children: ReactNode }>) {
  return (
    <svg
      aria-hidden="true"
      {...relayProps(relay)}
      viewBox={`0 0 ${String(TOWER_VIEW.width)} ${String(TOWER_VIEW.height)}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 size-full overflow-visible"
    >
      {children}
    </svg>
  );
}

const FRAME = 'relative h-(--tower-h) lg:h-full';
const STAGE =
  'absolute top-1/2 left-1/2 aspect-square h-full -translate-1/2 lg:h-[min(100%,60rem)]';
const ANCHOR = 'absolute top-[91%] left-1/2 size-0';
const HORIZON = 'absolute top-[70%] left-[14%] size-0';
const FOCUS = 'absolute top-[7%] left-1/2 size-0';

export function TowerStage() {
  return (
    <div className={FRAME}>
      <Container className="h-full">
        <div className="relative h-full lg:w-2/5">
          <div className={STAGE}>
            <div {...relayAnchor} className={ANCHOR} />
            <div {...relayHorizon} className={HORIZON} />
            <div {...relayFocus} className={FOCUS} />
            <TowerLayer relay={TOWER_LAYERS.sky}>
              <TowerSky />
            </TowerLayer>
            <div {...relayGroup} className="absolute inset-0">
              <TowerLayer relay={TOWER_LAYERS.far}>
                <FarRange />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.tower}>
                <TowerBody />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.base}>
                <Plateau />
                <TowerBase />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.tower}>
                <EyeOfFire />
                <g className="opacity-75 dark:opacity-100">
                  <Clouds banks={towerWisps} defs="about" />
                </g>
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.near}>
                <NearGround />
              </TowerLayer>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
