import type { ReactNode } from 'react';
import { Clouds } from '@/components/scene/SceneAtmosphere';
import { Container } from '@/components/ui/Container';
import { TOWER_LAYERS, TOWER_VIEW, towerWisps } from '@/lib/scene/gorgoroth';
import {
  relayAnchor,
  relayFocus,
  relayGroup,
  relayHorizon,
  relayProps,
  type RelayKind,
} from '@/lib/scene/relay/relayAttrs';
import { EyeOfFire } from '@/sections/about/scene/EyeOfFire';
import { TowerBase } from '@/sections/about/scene/TowerBase';
import { TowerBody } from '@/sections/about/scene/TowerBody';
import { FarRange, NearGround, Plateau, TowerSky } from '@/sections/about/scene/TowerLand';

/**
 * Una capa de la escena: un `svg` propio, del mismo tamaño que las demás y sin recortar. Las
 * capas quietas (la torre, la cadena) no comparten `svg` con nada animado: cuando el Ojo arde o
 * la niebla se mueve, solo se vuelve a pintar su capa. La cámara la mueve según su distancia.
 */
function TowerLayer({ relay, children }: Readonly<{ relay: RelayKind; children: ReactNode }>) {
  return (
    <svg
      aria-hidden="true"
      {...relayProps(relay)}
      viewBox={`0 0 ${String(TOWER_VIEW.width)} ${String(TOWER_VIEW.height)}`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 size-full overflow-visible"
    >
      {children}
    </svg>
  );
}

// El marco: por debajo de `lg`, una franja de `--tower-h` arriba de la pantalla (la sección deja
// ese mismo alto libre arriba del texto). Desde `lg`, la pantalla entera debajo de la navbar.
const FRAME = 'relative h-(--tower-h) lg:h-full';

// El escenario: un cuadrado centrado en la columna izquierda del contenido (desde `lg`) o en la
// franja (por debajo), tan alto como ella (desde `lg`, hasta 60rem). La torre ocupa del 4 % al
// 94 % de su alto: se ve entera, del Ojo a la roca del pie, también en pantallas bajas.
const STAGE =
  'absolute top-1/2 left-1/2 aspect-square h-full -translate-1/2 lg:h-[min(100%,60rem)]';

// Los dos puntos de la cámara: el pie de la torre, en la puerta (desde ahí entra, grande) y, a su
// izquierda, el punto del horizonte donde se posa el volcán del Hero, chico, detrás del risco.
const ANCHOR = 'absolute top-[91%] left-1/2 size-0';
const HORIZON = 'absolute top-[70%] left-[14%] size-0';
// Mientras la torre llega, la cámara mira el Ojo: la torre crece alrededor de él y el Ojo se ve
// desde el principio, en vez de un muro cortado arriba.
const FOCUS = 'absolute top-[7%] left-1/2 size-0';

/**
 * La escena, de atrás hacia adelante: el cielo de ceniza, la cadena lejana, la aguja, su pie
 * sobre la meseta, el Ojo con los cuernos y, delante, la niebla y los peñascos. Todo menos el
 * cielo llega como un solo cuerpo (`relayGroup`): ninguna capa se ve a través de otra.
 */
export function TowerStage() {
  return (
    <div className={FRAME}>
      <Container className="h-full">
        <div className="relative h-full lg:w-2/5">
          <div className={STAGE}>
            <div {...relayAnchor} className={ANCHOR} />
            <div {...relayHorizon} className={HORIZON} />
            <div {...relayFocus} className={FOCUS} />
            <TowerLayer relay={TOWER_LAYERS.sky}>
              <TowerSky />
            </TowerLayer>
            <div {...relayGroup} className="absolute inset-0">
              <TowerLayer relay={TOWER_LAYERS.far}>
                <FarRange />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.tower}>
                <TowerBody />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.base}>
                <Plateau />
                <TowerBase />
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.tower}>
                <EyeOfFire />
                <g className="opacity-75 dark:opacity-100">
                  <Clouds banks={towerWisps} defs="about" />
                </g>
              </TowerLayer>
              <TowerLayer relay={TOWER_LAYERS.near}>
                <NearGround />
              </TowerLayer>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
