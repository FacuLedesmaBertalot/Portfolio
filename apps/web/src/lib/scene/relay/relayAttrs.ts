export interface RelayDepth {
  z: number;
  compact?: number;
}

export function relayDepth({ z, compact = z }: RelayDepth) {
  return { 'data-relay': 'depth', 'data-z': String(z), 'data-z-compact': String(compact) };
}

export const relayStill = { 'data-relay': 'still' } as const;
export const relayBackdrop = { 'data-relay': 'backdrop' } as const;
export const relayGroup = { 'data-relay-group': '' } as const;
export type RelayKind = RelayDepth | 'still' | 'backdrop';

export function relayProps(kind: RelayKind) {
  switch (kind) {
    case 'still':
      return relayStill;
    case 'backdrop':
      return relayBackdrop;
    default:
      return relayDepth(kind);
  }
}

export const relayAnchor = { 'data-relay-anchor': '' } as const;
export const relayFocus = { 'data-relay-focus': '' } as const;
export const relayHorizon = { 'data-relay-horizon': '' } as const;
