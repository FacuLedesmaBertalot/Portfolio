import type { ReactNode } from 'react';
import type { SceneLayerDepth } from '@/lib/scene/mountainScene';
import { relayProps } from '@/lib/scene/relay/relayAttrs';
import { SCENE } from '@/lib/scene/sceneGeometry';

const LANDSCAPE = { width: SCENE.width, height: SCENE.height, anchor: 'xMidYMax' } as const;

interface SceneLayerProps {
  /** La profundidad de la capa para el cursor y para la cámara del fondo (ver `LAYERS`). */
  layer: SceneLayerDepth;
  /** El lienzo de la capa. Por defecto el del paisaje, anclado abajo; el cielo usa el suyo. */
  view?: { width: number; height: number; anchor: string };
  children: ReactNode;
}

/**
 * Una capa del paisaje: un `svg` propio, del mismo tamaño que las demás. Al ser elementos
 * separados, el navegador mueve cada capa por su cuenta (`translate` el cursor, `transform` la
 * cámara del fondo) y, cuando algo se anima (humo, niebla), solo vuelve a dibujar su capa y no
 * toda la escena.
 */
export function SceneLayer({ layer, view = LANDSCAPE, children }: Readonly<SceneLayerProps>) {
  return (
    <svg
      aria-hidden="true"
      {...relayProps(layer.relay)}
      data-depth={layer.depth}
      viewBox={`0 0 ${String(view.width)} ${String(view.height)}`}
      preserveAspectRatio={`${view.anchor} slice`}
      className="absolute inset-0 size-full overflow-visible transition-[translate] duration-700 ease-out"
    >
      {children}
    </svg>
  );
}
