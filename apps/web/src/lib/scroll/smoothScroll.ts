import Lenis from 'lenis';

type Listener = () => void;

const listeners = new Set<Listener>();
const notify = () => {
  for (const listener of listeners) listener();
};

// Cuánto se acerca el scroll a su destino por cuadro (a 60 cuadros por segundo; Lenis lo
// convierte en un amortiguado que no depende de la tasa de cuadros). Más bajo, más pausado:
// una muesca de la rueda se reparte en algo más de medio segundo.
const LERP = 0.08;

/**
 * Suaviza el scroll de la rueda del mouse en toda la página (Lenis). El scroll sigue siendo el
 * del navegador: el teclado, la barra, los enlaces con `#` y el táctil funcionan como siempre;
 * solo cada muesca de la rueda, en vez de saltar, llega a su destino en varios cuadros. Devuelve
 * cómo apagarlo.
 */
export function startSmoothScroll(): () => void {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: LERP,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
  });
  lenis.on('scroll', notify);
  return () => {
    lenis.destroy();
  };
}

/**
 * Avisa en el mismo cuadro en que el scroll suave mueve la página (y no en el siguiente, como el
 * evento `scroll`): así el fondo y el texto se mueven juntos.
 */
export function onSmoothScroll(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
