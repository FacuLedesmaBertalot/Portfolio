import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import type { RidgeFrame } from '@/lib/scene/sceneGeometry';

export const VALE_VIEW = { width: 1600, height: 1000 } as const;
export const VALE_FRAME: RidgeFrame = { floor: 2100, left: -2400, right: 4000 };

export const VALE_LAYERS = {
  clouds: { z: 3 },
  wall: { z: 2.1 },
  haze: { z: 1.5 },
  vale: { z: 1 },
  mist: { z: 0.8 },
  near: { z: 0.55 },
} as const satisfies Record<string, RelayKind>;
