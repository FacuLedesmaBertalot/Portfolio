import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import type { RidgeFrame } from '@/lib/scene/sceneGeometry';

export const GATE_VIEW = { width: 1000, height: 1000 } as const;

export const WASH_FLOOR = 1100;
export const LAND_FRAME: RidgeFrame = { floor: 6000, left: -12000, right: 13000 };

export const GATE_LAYERS = {
  sky: 'backdrop',
  hills: { z: 2.2 },
  haze: { z: 1.7 },
  wall: { z: 1 },
  cliff: { z: 0.82 },
  mist: { z: 0.68 },
  near: { z: 0.5 },
} as const satisfies Record<string, RelayKind>;
