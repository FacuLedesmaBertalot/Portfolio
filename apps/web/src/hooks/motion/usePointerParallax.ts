import { useEffect, type RefObject } from 'react';

const DEPTH_SELECTOR = '[data-depth]';
const VERTICAL_SHARE = 0.4;

export function usePointerParallax(
  host: RefObject<HTMLElement | null>,
  scene: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const hostElement = host.current;
    const sceneElement = scene.current;
    if (!enabled || !hostElement || !sceneElement) return;

    const layers = Array.from(sceneElement.querySelectorAll<SVGElement>(DEPTH_SELECTOR));
    const offset = { x: 0, y: 0 };
    let frame = 0;

    const apply = () => {
      frame = 0;
      for (const layer of layers) {
        const depth = Number(layer.dataset.depth);
        const x = (-offset.x * depth).toFixed(1);
        const y = (-offset.y * depth * VERTICAL_SHARE).toFixed(1);
        layer.style.translate = `${x}px ${y}px`;
      }
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(apply);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = hostElement.getBoundingClientRect();
      offset.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      offset.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      schedule();
    };
    const onLeave = () => {
      offset.x = 0;
      offset.y = 0;
      schedule();
    };

    hostElement.addEventListener('pointermove', onMove);
    hostElement.addEventListener('pointerleave', onLeave);
    return () => {
      hostElement.removeEventListener('pointermove', onMove);
      hostElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      for (const layer of layers) layer.style.translate = '';
    };
  }, [host, scene, enabled]);
}
