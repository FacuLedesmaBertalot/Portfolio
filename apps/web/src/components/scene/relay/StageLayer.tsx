import type { ReactNode } from 'react';
import { relayProps, type RelayKind } from '@/lib/scene/relay/relayAttrs';

interface StageLayerProps {
  relay: RelayKind;
  view: { width: number; height: number };
  children: ReactNode;
}

export function StageLayer({ relay, view, children }: Readonly<StageLayerProps>) {
  return (
    <svg
      aria-hidden="true"
      {...relayProps(relay)}
      viewBox={`0 0 ${String(view.width)} ${String(view.height)}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 size-full overflow-visible"
    >
      {children}
    </svg>
  );
}
