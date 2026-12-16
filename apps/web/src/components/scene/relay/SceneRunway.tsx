/**
 * La pista entre dos secciones: un tramo de scroll sin contenido en el que se ve solo el fondo
 * mientras la cámara pasa de un lugar al siguiente. `useSceneRelay` la suma al relevo de la
 * sección que la sigue, así el viaje dura más que una pantalla y no se lee como un salto. Los
 * enlaces de la navbar llevan a la sección, después de la pista: ahí la escena ya llegó.
 */
export function SceneRunway() {
  return <div aria-hidden="true" data-scene-runway="" className="h-[75svh]" />;
}
