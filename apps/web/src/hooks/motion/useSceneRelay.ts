import { useLayoutEffect } from 'react';
import { CAMERA_MOVE } from '@/data/scene/places';
import {
  applyRelay,
  measureRelay,
  primeRelay,
  resetRelay,
  type RelayMode,
} from '@/lib/scene/relay/relayDom';
import { lensFor } from '@/lib/scene/relay/relayMath';
import { onSmoothScroll } from '@/lib/scroll/smoothScroll';

// Desde `lg` (64rem en Tailwind) cada capa usa su profundidad; por debajo, la compacta.
const WIDE = '(min-width: 64rem)';

/**
 * Mueve la cámara del fondo con el scroll (ver `data/scene/places.ts`). Un listener pasivo de
 * `scroll` agenda un `requestAnimationFrame`; en cada cuadro lee dónde están las secciones y
 * escribe `transform` y `opacity` en cada capa. Nada de estado de React por cuadro. Mide de nuevo
 * cuando cambia el tamaño del escenario o de una sección, o cuando una sección monta su escena.
 */
export function useSceneRelay(stage: HTMLElement | null, mode: RelayMode) {
  // `useLayoutEffect`: la primera pose se escribe antes del primer pintado, así el lugar que
  // todavía no llegó nunca se ve un cuadro en reposo.
  useLayoutEffect(() => {
    if (!stage) return;
    const lens = lensFor(CAMERA_MOVE);
    const optics = { mode, lens };
    const wide = window.matchMedia(WIDE);
    const measure = () => measureRelay(stage, !wide.matches, lens.direction < 0);
    let scene = measure();
    let frame = 0;

    const apply = () => {
      frame = 0;
      applyRelay(scene, optics);
    };
    const remeasure = () => {
      resetRelay(scene);
      scene = measure();
      primeRelay(scene, mode);
      apply();
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(apply);
    };

    const sizes = new ResizeObserver(remeasure);
    sizes.observe(stage);
    for (const { section } of scene.places) if (section) sizes.observe(section);
    const content = new MutationObserver(remeasure);
    content.observe(stage, { childList: true, subtree: true });
    remeasure();
    window.addEventListener('scroll', schedule, { passive: true });
    // Con el scroll suave, en el mismo cuadro en que se mueve la página.
    const stopSmooth = onSmoothScroll(() => {
      cancelAnimationFrame(frame);
      apply();
    });

    return () => {
      stopSmooth();
      window.removeEventListener('scroll', schedule);
      sizes.disconnect();
      content.disconnect();
      cancelAnimationFrame(frame);
      resetRelay(scene);
    };
  }, [stage, mode]);
}
