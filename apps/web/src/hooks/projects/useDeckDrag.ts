import { useEffect, type RefObject } from 'react';
import { isDrag, swipeStep } from '@/lib/projects/swipe';

const RESISTANCE = 0.4;

function trackDrag(element: HTMLElement, onStep: (step: -1 | 1) => void) {
  let start: { x: number; time: number } | null = null;
  let dragged = false;

  const release = () => {
    start = null;
    delete element.dataset.dragging;
    element.style.translate = '';
  };
  const down = (event: PointerEvent) => {
    dragged = false;
    if (event.button === 0) start = { x: event.clientX, time: event.timeStamp };
  };
  const move = (event: PointerEvent) => {
    if (!start) return;
    const distance = event.clientX - start.x;
    if (!dragged && !isDrag(distance)) return;
    if (!dragged) element.setPointerCapture(event.pointerId);
    dragged = true;
    element.dataset.dragging = '';
    element.style.translate = `${String(distance * RESISTANCE)}px 0`;
  };
  const up = (event: PointerEvent) => {
    const step = start ? swipeStep(event.clientX - start.x, event.timeStamp - start.time) : 0;
    release();
    if (step !== 0) onStep(step);
  };
  const click = (event: MouseEvent) => {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
    dragged = false;
  };
  const dragStart = (event: DragEvent) => {
    event.preventDefault();
  };

  const controller = new AbortController();
  const { signal } = controller;
  element.addEventListener('pointerdown', down, { signal });
  element.addEventListener('pointermove', move, { signal });
  element.addEventListener('pointerup', up, { signal });
  element.addEventListener('pointercancel', release, { signal });
  element.addEventListener('click', click, { signal, capture: true });
  element.addEventListener('dragstart', dragStart, { signal });
  return () => {
    controller.abort();
  };
}

export function useDeckDrag(ref: RefObject<HTMLElement | null>, onStep: (step: -1 | 1) => void) {
  useEffect(() => {
    const element = ref.current;
    return element ? trackDrag(element, onStep) : undefined;
  }, [ref, onStep]);
}
