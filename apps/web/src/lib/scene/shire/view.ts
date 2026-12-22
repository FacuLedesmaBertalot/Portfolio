import type { RelayKind } from '@/lib/scene/relay/relayAttrs';
import type { RidgeFrame } from '@/lib/scene/sceneGeometry';

export const SHIRE_VIEW = { width: 1600, height: 1000 } as const;
export const SHIRE_FRAME: RidgeFrame = { floor: 2100, left: -2400, right: 4000 };

export const SHIRE_LAYERS = {
  clouds: { z: 3 },
  downs: { z: 2.2 },
  valley: { z: 1.5 },
  hill: { z: 1 },
  near: { z: 0.55 },
} as const satisfies Record<string, RelayKind>;
