import { cx } from '@/lib/ui/cx';

// Con el Hero fuera de pantalla, en otra pestaña o pausado, todo se congela donde está.
const PAUSABLE = 'group-data-[running=false]:[animation-play-state:paused]';

// Los elementos SVG escalan desde su propia caja, no desde el origen del lienzo.
export const FROM_CENTER = 'origin-center [transform-box:fill-box]';

/**
 * Una animación de la escena: se pausa con el Hero y con movimiento reducido no corre.
 * `name` es la clase `animate-*` completa, para que Tailwind la encuentre.
 */
export function animated(name: string): string {
  return cx(PAUSABLE, name, 'motion-reduce:animate-none');
}
