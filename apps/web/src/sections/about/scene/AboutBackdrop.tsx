import { Container } from '@/components/ui/Container';
import { relayStill } from '@/lib/scene/relay/relayAttrs';
import { cx } from '@/lib/ui/cx';
import { TowerDefs } from '@/sections/about/scene/TowerDefs';
import { TowerStage } from '@/sections/about/scene/TowerStage';
import { TOWER_STRIP } from '@/sections/about/scene/towerStrip';

/**
 * El fondo de Sobre mí, el segundo lugar del viaje: Barad-dûr, la torre del Ojo, en el mismo
 * mundo que el Hero (acuarela con pluma, ceniza de Mordor y el ámbar como única luz). Al bajar
 * desde el Hero, la torre entra grande desde el frente y se acomoda a la izquierda (desde `lg`) o
 * en la franja de arriba (por debajo), con el volcán chico en el horizonte. Se monta en el
 * escenario con `ScenePlace`.
 */
export function AboutBackdrop() {
  return (
    <div className={cx('absolute inset-0', TOWER_STRIP)}>
      <TowerDefs />
      <TowerStage />
      <div {...relayStill} className="absolute inset-0">
        <div className="absolute inset-0 bg-grain opacity-[0.07] dark:opacity-[0.09] dark:invert" />
      </div>
    </div>
  );
}

/**
 * El papel detrás del texto, que sube con la sección. Por debajo de `lg`, desde el pie de la
 * franja de la torre hacia abajo (la torre se ve entera arriba); desde `lg`, a la derecha de la columna de la torre, con el borde
 * de arriba difuminado para que entre sin cortes.
 */
export function AboutVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--tower-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="absolute inset-0 hidden lg:flex">
        <div className="w-2/5 shrink-0" />
        <div className="relative flex-1">
          <div className="absolute inset-y-0 -right-[50vw] -left-24 bg-[linear-gradient(to_right,transparent,var(--canvas)_7rem)] [mask-image:linear-gradient(to_bottom,transparent,black_5rem)]" />
        </div>
      </Container>
    </div>
  );
}
