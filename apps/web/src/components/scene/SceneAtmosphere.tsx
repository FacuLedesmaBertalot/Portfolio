import type { ReactNode } from 'react';
import type { MistBank } from '@/lib/scene/mistBanks';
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

const DRIFT = animated('animate-drift');
const REVERSE = '[--drift-direction:alternate-reverse]';

type Defs = 'hero' | 'about' | 'stack' | 'projects' | 'certificates' | 'contact';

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

interface MistBanksProps {
  banks: readonly MistBank[];
  defs: Defs;
}

export function MistBanks({ banks, defs }: Readonly<MistBanksProps>) {
  return (
    <g>
      {banks.map(({ x, puffs, duration, reverse }) => (
        <Drift key={x} duration={duration} reverse={reverse}>
          {puffs.map(({ cx: along, cy, rx, ry }) => (
            <ellipse key={along} cx={along} cy={cy} rx={rx} ry={ry} fill={`url(#${defs}-mist)`} />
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
