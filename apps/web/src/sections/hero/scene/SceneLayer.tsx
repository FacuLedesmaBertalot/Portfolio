import type { ReactNode } from 'react';
import type { SceneLayerDepth } from '@/lib/scene/mountainScene';
import { relayProps } from '@/lib/scene/relay/relayAttrs';
import { SCENE } from '@/lib/scene/sceneGeometry';

const LANDSCAPE = { width: SCENE.width, height: SCENE.height, anchor: 'xMidYMax' } as const;

interface SceneLayerProps {
  layer: SceneLayerDepth;
  view?: { width: number; height: number; anchor: string };
  children: ReactNode;
}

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
