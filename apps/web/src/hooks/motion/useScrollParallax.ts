import { useEffect, type RefObject } from 'react';

export type ParallaxState = 'on' | 'frozen' | 'off';

export type ParallaxRest = 'page-top' | 'center' | 'page-bottom';

interface ScrollParallaxOptions {
  state: ParallaxState;
  rest: ParallaxRest;
  range: number;
}

const SPEED_SELECTOR = '[data-speed]';

export function parallaxState(reduced: boolean, running: boolean): ParallaxState {
  if (reduced) return 'off';
  return running ? 'on' : 'frozen';
}

function distanceFromRest(scene: HTMLElement, rest: ParallaxRest): number {
  switch (rest) {
    case 'page-top':
      return window.scrollY;
    case 'page-bottom':
      return window.scrollY + window.innerHeight - document.documentElement.scrollHeight;
    case 'center': {
      const box = scene.getBoundingClientRect();
      return window.innerHeight / 2 - (box.top + box.height / 2);
    }
  }
}

const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value));

export function useScrollParallax(
  scene: RefObject<HTMLElement | null>,
  { state, rest, range }: ScrollParallaxOptions,
) {
  useEffect(() => {
    const sceneElement = scene.current;
    if (!sceneElement || state === 'frozen') return;
    const layers = Array.from(
      sceneElement.querySelectorAll<HTMLElement | SVGElement>(SPEED_SELECTOR),
    );
    if (state === 'off') {
      for (const layer of layers) layer.style.transform = '';
      return;
    }

    const speeds = layers.map((layer) => Number(layer.dataset.speed));
    let frame = 0;
    const apply = () => {
      frame = 0;
      const distance = distanceFromRest(sceneElement, rest);
      layers.forEach((layer, index) => {
        const shift = clamp(distance * speeds[index], range).toFixed(1);
        layer.style.transform = `translate3d(0, ${shift}px, 0)`;
      });
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(apply);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [scene, state, rest, range]);
}
