import type { Rubble } from '@/lib/scene/baradDur/rubble';
import { PEN, STONE } from '@/sections/about/scene/towerTones';

interface CarvedRockProps {
  rock: Rubble;
  /** El `id` del recorte con la forma de la masa (ver `TowerDefs`). */
  clip: string;
}

/**
 * Roca picada en bloques (ver `rubble`): la masa, y dentro de ella cada bloque con su cara de luz,
 * la de costado y la de sombra, las hendijas entre bloques y el filo con luz; el contorno, a pluma.
 */
export function CarvedRock({ rock, clip }: Readonly<CarvedRockProps>) {
  return (
    <g>
      <path d={rock.body} className={STONE.mid} />
      <g clipPath={`url(#${clip})`}>
        <path d={rock.mid} className={STONE.mid} />
        <path d={rock.dark} className={STONE.dark} />
        <path d={rock.lit} className={STONE.lit} />
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={rock.seams} strokeWidth="1" className={PEN.groove} />
          <path d={rock.lights} strokeWidth="0.6" className={PEN.light} />
        </g>
      </g>
      <path d={rock.body} fill="none" strokeWidth="1.1" className={PEN.edge} />
    </g>
  );
}
