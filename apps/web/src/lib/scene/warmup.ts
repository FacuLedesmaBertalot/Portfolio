const INTENT = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const;

export function onFirstIntent(listener: () => void): () => void {
  const options = { passive: true, capture: true } as const;
  const stop = () => {
    for (const type of INTENT) window.removeEventListener(type, handle, options);
  };
  const handle = () => {
    stop();
    listener();
  };
  for (const type of INTENT) window.addEventListener(type, handle, options);
  return stop;
}

export function whenIdle(task: () => void): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(task, { timeout: 500 });
    return () => {
      window.cancelIdleCallback(id);
    };
  }
  const timer = globalThis.setTimeout(task, 100);
  return () => {
    globalThis.clearTimeout(timer);
  };
}
