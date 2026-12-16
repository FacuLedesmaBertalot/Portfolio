/**
 * El viaje del fondo: un solo paisaje de la Tierra Media que la cámara recorre con el scroll.
 * Cada lugar es la escena de una sección y van en el orden de la página. Entre dos secciones la
 * cámara pasa de un lugar al siguiente, guiada por la posición del scroll (ver DESIGN.md,
 * "Relevo de escenas").
 *
 * Para sumar un lugar: agregarlo acá, en el orden de su sección, y dibujarlo dentro de
 * `<ScenePlace id="...">` en su sección. Los lugares que ya están no se tocan.
 */

/**
 * Cómo sigue el marco de la escena a su sección. `section`: el marco es la sección (sube con ella
 * mientras la sección sea más alta que la pantalla y, cuando su borde de abajo llega al de la
 * pantalla, se queda). `stage`: el marco es la pantalla, debajo de la navbar.
 */
export type PlaceFrame = 'section' | 'stage';

export interface ScenePlaceEntry {
  id: string;
  /** El `id` de la sección: el relevo hacia este lugar pasa mientras esa sección entra. */
  section: string;
  frame: PlaceFrame;
}

export const scenePlaces = [
  { id: 'mount-doom', section: 'hero', frame: 'section' },
  { id: 'barad-dur', section: 'about', frame: 'stage' },
] as const satisfies readonly ScenePlaceEntry[];

export type ScenePlaceId = (typeof scenePlaces)[number]['id'];

/**
 * Hacia dónde va la cámara al bajar. `pull-back`: retrocede; el lugar que se deja se achica hacia
 * el horizonte y el que sigue entra grande desde el frente y se acomoda en su sitio. `fly-in`:
 * avanza; el lugar que se deja crece y pasa de largo, y el que sigue crece desde el fondo.
 * Cambiar este valor invierte el viaje entero. Al subir, todo vuelve por el mismo camino.
 */
export type CameraMove = 'pull-back' | 'fly-in';

export const CAMERA_MOVE: CameraMove = 'pull-back';
