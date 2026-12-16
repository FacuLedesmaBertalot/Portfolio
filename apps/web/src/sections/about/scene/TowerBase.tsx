import {
  fortressFront,
  fortressMasonry,
  fortressWalls,
  gate,
  GATE,
  turrets,
} from '@/lib/scene/baradDur/fortress';
import { MODEL_FIT } from '@/lib/scene/baradDur/model';
import { cliffs, rim, spireRocks } from '@/lib/scene/baradDur/rocks';
import { CarvedRock } from '@/sections/about/scene/CarvedRock';
import { PEN, STONE } from '@/sections/about/scene/towerTones';

/** Las dos torrecillas sueltas: fuste con anillos, ventanas y la corona de púas. */
function Turrets() {
  return (
    <g>
      <path d={turrets.outline} className={STONE.mid} />
      <path d={turrets.shade} className={STONE.shade} />
      <path d={turrets.slits} className={STONE.hollow} />
      <g fill="none" strokeLinecap="round">
        <path d={turrets.rings} strokeWidth="1.6" className={PEN.groove} />
        <path d={turrets.light} strokeWidth="0.8" className={PEN.light} />
        <path d={turrets.outline} strokeWidth="1.1" className={PEN.edge} />
      </g>
    </g>
  );
}

/** La fortaleza: la muralla con sus pilares y, al frente, contrafuertes, aguilones y portales. */
function Fortress() {
  return (
    <g>
      <path d={fortressWalls} className={STONE.dark} />
      <g clipPath="url(#about-walls-clip)">
        <path d={fortressMasonry.sunk} className={STONE.deep} />
        <path d={fortressMasonry.faces} className={STONE.mid} />
        <path d={fortressMasonry.lit} className={STONE.sheen} />
        <path d={fortressMasonry.windows} className={STONE.hollow} />
        <g fill="none" strokeLinecap="round">
          <path d={fortressMasonry.ledges} strokeWidth="1.4" className={PEN.groove} />
          <path d={fortressMasonry.lights} strokeWidth="0.7" className={PEN.light} />
        </g>
      </g>
      <path d={fortressFront.gables} className={STONE.mid} />
      <path d={fortressFront.portals} className={STONE.hollow} />
      <path d={fortressFront.buttresses} className={STONE.mid} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={fortressFront.lights} strokeWidth="0.8" className={PEN.light} />
        <path d={fortressFront.buttresses} strokeWidth="0.8" className={PEN.edge} />
        <path d={fortressWalls} strokeWidth="1.1" className={PEN.edge} />
      </g>
    </g>
  );
}

/** El borde de roca del frente y la puerta, el único punto de luz del pie. */
function Rim() {
  return (
    <g>
      <path d={rim.face} className={STONE.mid} />
      <path d={rim.lip} className={STONE.lit} />
      <g fill="none" strokeLinecap="round">
        <path d={rim.strata} strokeWidth="1" className={PEN.groove} />
        <path d={rim.face} strokeWidth="1.1" className={PEN.edge} />
      </g>
      <circle cx={GATE[0]} cy={GATE[1]} r="16" fill="url(#about-gate-glow)" />
      <path d={gate} className="fill-amber-500 dark:fill-amber-400" />
    </g>
  );
}

/**
 * El pie de la torre: las rocas que trepan por la aguja, las torrecillas, los riscos de los
 * costados, la fortaleza y el borde de roca. Va un poco más cerca que la aguja: al llegar, se
 * separa apenas de ella.
 */
export function TowerBase() {
  return (
    <g transform={MODEL_FIT}>
      <CarvedRock rock={spireRocks} clip="about-rocks-clip" />
      <Turrets />
      <CarvedRock rock={cliffs} clip="about-cliffs-clip" />
      <Fortress />
      <Rim />
    </g>
  );
}
