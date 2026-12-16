import { cx } from '@/lib/ui/cx';

// Con la sección fuera de pantalla, en otra pestaña o pausada, todo se congela donde está. La
// escena lleva `group` y `data-running` (el Hero y Sobre mí).
const PAUSABLE = 'group-data-[running=false]:[animation-play-state:paused]';

// Los elementos SVG escalan desde su propia caja, no desde el origen del lienzo.
export const FROM_CENTER = 'origin-center [transform-box:fill-box]';

/**
 * Una animación de la escena: se pausa con su sección y con movimiento reducido no corre.
 * `name` es la clase `animate-*` completa, para que Tailwind la encuentre.
 */
export function animated(name: string): string {
  return cx(PAUSABLE, name, 'motion-reduce:animate-none');
}
