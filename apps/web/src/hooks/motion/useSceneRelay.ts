import { useLayoutEffect } from 'react';
import { CAMERA_MOVE } from '@/data/scene/places';
import { applyRelay, measureRelay, type RelayMode } from '@/lib/scene/relay/relayDom';
import { lensFor } from '@/lib/scene/relay/relayMath';
import { primeRelay, resetRelay } from '@/lib/scene/relay/relayStyles';
import { onSmoothScroll } from '@/lib/scroll/smoothScroll';

const WIDE = '(min-width: 64rem)';

export function useSceneRelay(stage: HTMLElement | null, mode: RelayMode) {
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
    const sizes = new ResizeObserver(() => {
      remeasure();
    });
    const remeasure = () => {
      resetRelay(scene);
      scene = measure();
      for (const { section } of scene.places) if (section) sizes.observe(section);
      primeRelay(scene, mode);
      apply();
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(apply);
    };

    sizes.observe(stage);
    if (stage.nextElementSibling) sizes.observe(stage.nextElementSibling);
    const content = new MutationObserver(remeasure);
    content.observe(stage, { childList: true, subtree: true });
    remeasure();
    window.addEventListener('scroll', schedule, { passive: true });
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
