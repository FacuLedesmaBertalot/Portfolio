import { SCENE_APPROACH } from '@/lib/scene/approach';

const FAR_IN_SCREENS = 2.5;

export function canFade(): boolean {
  return 'startViewTransition' in document;
}

function isPlainClick(event: MouseEvent): boolean {
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  return event.button === 0 && !modified && !event.defaultPrevented;
}

export function farAnchorTarget(event: MouseEvent): HTMLElement | null {
  if (!isPlainClick(event) || !(event.target instanceof Element)) return null;
  const href = event.target.closest('a[href^="#"]')?.getAttribute('href');
  const target = href ? document.getElementById(href.slice(1)) : null;
  if (!target) return null;
  const distance = Math.abs(target.getBoundingClientRect().top);
  return distance > window.innerHeight * FAR_IN_SCREENS ? target : null;
}

export function fadeToAnchor(target: HTMLElement): void {
  document.startViewTransition(() => {
    const { style } = document.documentElement;
    style.scrollBehavior = 'auto';
    target.dispatchEvent(new Event(SCENE_APPROACH));
    window.location.hash = target.id;
    target.scrollIntoView({ behavior: 'instant' });
    style.scrollBehavior = '';
  });
}
