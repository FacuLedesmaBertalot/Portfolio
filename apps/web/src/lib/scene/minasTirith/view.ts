import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import type { RidgeFrame } from '@/lib/scene/sceneGeometry';

export const CITY_VIEW = { width: 1600, height: 1000 } as const;

export const WASH_FLOOR = 1000;
export const LAND_FRAME: RidgeFrame = { floor: 2100, left: -2400, right: 4000 };

export const CITY_LAYERS = {
  sky: 'backdrop',
  clouds: { z: 3 },
  far: { z: 2.6 },
  mountain: { z: 1.9 },
  haze: { z: 1.5 },
  city: { z: 1 },
  mist: { z: 0.8 },
  meadow: { z: 0.62 },
  near: { z: 0.5 },
} as const satisfies Record<string, RelayKind>;
