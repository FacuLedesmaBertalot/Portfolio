/**
 * Cómo declara una escena sus capas para la cámara (`useSceneRelay`). Se esparcen en el elemento
 * de la capa (`<svg {...relayDepth(...)}>`): la capa tiene que llenar a su padre (`absolute
 * inset-0`), que es contra lo que se mide.
 */

/** La distancia de una capa en reposo: 1 es el plano de la escena; menos, más cerca. */
export interface RelayDepth {
  z: number;
  /** Por debajo de `lg`: menos planos (varias capas comparten distancia). Por defecto, `z`. */
  compact?: number;
}

export function relayDepth({ z, compact = z }: RelayDepth) {
  return { 'data-relay': 'depth', 'data-z': String(z), 'data-z-compact': String(compact) };
}

/**
 * Lo que la cámara no aleja: el cielo (está en el infinito), el grano, la luz ambiente y el suelo
 * que queda bajo la cámara. No se mueve: aparece y se va con su lugar.
 */
export const relayStill = { 'data-relay': 'still' } as const;

/**
 * El fondo liso de un lugar (el degradé del cielo): como `still`, pero mientras queda debajo del
 * otro lugar no se funde, así entre los dos nunca se ve el lienzo. Solo se funde cuando está arriba.
 */
export const relayBackdrop = { 'data-relay': 'backdrop' } as const;

/**
 * Un grupo de capas con distancia que llega como un solo cuerpo: mientras su lugar entra se funde
 * el grupo entero y no cada capa, así ninguna se ve a través de la que tiene delante (la aguja a
 * través de la fortaleza). Las capas siguen moviéndose cada una según su distancia.
 */
export const relayGroup = { 'data-relay-group': '' } as const;

/** Una capa con distancia o sin ella (`still`, `backdrop`). */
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

/**
 * El punto donde se apoya un lugar (el pie del volcán, el de la torre): cuando el lugar llega,
 * crece desde ahí; cuando se va, se achica alrededor de él.
 */
export const relayAnchor = { 'data-relay-anchor': '' } as const;

/**
 * El punto que la cámara mira mientras el lugar llega (el Ojo, en Barad-dûr): el lugar crece o
 * se achica alrededor de él, así lo importante se ve desde el principio. Sin este punto, el
 * anclaje.
 */
export const relayFocus = { 'data-relay-focus': '' } as const;

/**
 * En un lugar, el punto del horizonte donde se posa el anterior: su anclaje viaja hasta ahí
 * mientras se achica. Sin este punto, el anterior se achica en su sitio.
 */
export const relayHorizon = { 'data-relay-horizon': '' } as const;
