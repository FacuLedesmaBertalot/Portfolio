import Lenis from 'lenis';

type Listener = () => void;

const listeners = new Set<Listener>();
const notify = () => {
  for (const listener of listeners) listener();
};

const LERP = 0.08;
const STEP_SECONDS = 0.25;

let active: Lenis | null = null;

export function startSmoothScroll(): () => void {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: LERP,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
  });
  lenis.on('scroll', notify);
  active = lenis;
  return () => {
    active = null;
    lenis.destroy();
  };
}

export function scrollToY(top: number): void {
  if (active) active.scrollTo(top, { duration: STEP_SECONDS });
  else window.scrollTo({ top });
}

export function onSmoothScroll(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
