import type { ReactNode } from 'react';
import { animated } from '@/lib/scene/sceneClasses';
import {
  cloudPuffs,
  mistBlobs,
  type CloudBank,
  type Drifting,
  type MistBand,
} from '@/lib/scene/sceneAtmosphere';
import type { MurkBank } from '@/lib/scene/skyMurk';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';

// Van y vienen muy despacio; con movimiento reducido quedan quietas.
const DRIFT = animated('animate-drift');
const REVERSE = '[--drift-direction:alternate-reverse]';

/**
 * El prefijo de los degradés que pinta cada escena (`hero` o `about`): `<prefijo>-mist`,
 * `<prefijo>-cloud-lit`, `<prefijo>-murk-ash`... Cada escena define los suyos.
 */
type Defs = 'hero' | 'about';

/**
 * Lo que va y viene despacio. El vaivén va en su propio `g`: la animación CSS pisaría el
 * `transform` de SVG que ubica a cada pieza.
 */
function Drift({ duration, reverse, children }: Readonly<Drifting & { children: ReactNode }>) {
  return (
    <g style={cssVars({ '--drift-duration': duration })} className={cx(DRIFT, reverse && REVERSE)}>
      {children}
    </g>
  );
}

interface CloudsProps {
  banks: readonly CloudBank[];
  defs?: Defs;
}

/**
 * Nubes: cada una es un racimo de manchas suaves (la panza gris abajo, el borde claro arriba).
 * La posición va en un `g` y el vaivén en otro.
 */
export function Clouds({ banks, defs = 'hero' }: Readonly<CloudsProps>) {
  return (
    <g>
      {banks.map(({ x, y, scale, duration, reverse }) => (
        <g
          key={`${String(x)}-${String(y)}`}
          transform={`translate(${String(x)} ${String(y)}) scale(${String(scale)})`}
        >
          <Drift duration={duration} reverse={reverse}>
            {cloudPuffs.map(({ dx, dy, rx, ry, tone }) => (
              <ellipse
                key={`${String(dx)}-${String(dy)}`}
                cx={dx}
                cy={dy}
                rx={rx}
                ry={ry}
                fill={`url(#${defs}-cloud-${tone})`}
              />
            ))}
          </Drift>
        </g>
      ))}
    </g>
  );
}

interface MistProps {
  bands: readonly MistBand[];
  defs?: Defs;
}

/** Bandas de niebla que van y vienen despacio, más anchas que la escena para no mostrar bordes. */
export function Mist({ bands, defs = 'hero' }: Readonly<MistProps>) {
  return (
    <g>
      {bands.map((band) => (
        <Drift key={band.y} duration={band.duration} reverse={band.reverse}>
          {mistBlobs(band).map(({ cx: x, cy, rx, ry }) => (
            <ellipse key={x} cx={x} cy={cy} rx={rx} ry={ry} fill={`url(#${defs}-mist)`} />
          ))}
        </Drift>
      ))}
    </g>
  );
}

interface MurkProps {
  banks: readonly MurkBank[];
  defs?: Defs;
}

/** El manto de ceniza del cielo: manchas anchas que se pisan y que se mueven casi sin verse. */
export function Murk({ banks, defs = 'hero' }: Readonly<MurkProps>) {
  return (
    <g>
      {banks.map(({ x, y, rx, ry, tone, weight, duration, reverse }) => (
        <Drift key={`${String(x)}-${String(y)}`} duration={duration} reverse={reverse}>
          <ellipse
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            opacity={weight}
            fill={`url(#${defs}-murk-${tone})`}
          />
        </Drift>
      ))}
    </g>
  );
}
