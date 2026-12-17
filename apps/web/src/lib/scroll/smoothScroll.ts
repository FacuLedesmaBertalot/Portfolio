import Lenis from 'lenis';

type Listener = () => void;

const listeners = new Set<Listener>();
const notify = () => {
  for (const listener of listeners) listener();
};

const LERP = 0.08;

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

export function onSmoothScroll(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
