import {
  annex,
  annexStone,
  door,
  floorGlow,
  front,
  frontStone,
  hearths,
  windows,
} from '@/lib/scene/shire/smial';
import { DOOR, STONE } from '@/sections/contact/scene/shireTones';

const HOLLOW = 'fill-ochre-900 dark:fill-ochre-400';
const FRINGE = 'fill-moss-500 stroke-moss-700/50 dark:fill-moss-800 dark:stroke-moss-900';

interface FacadeProps {
  name: 'front' | 'annex';
  wall: typeof front;
  stone: typeof frontStone;
}

function Facade({ name, wall, stone }: Readonly<FacadeProps>) {
  return (
    <g>
      <path d={wall.body} className={STONE.wall} />
      <g clipPath={`url(#contact-${name}-clip)`}>
        <path d={stone.stones} className={STONE.block} />
        <path d={stone.joints} fill="none" strokeWidth="0.8" className={STONE.joint} />
        <path d={wall.shade} className={STONE.shadow} />
      </g>
    </g>
  );
}

function Arch({ stones }: Readonly<{ stones: readonly string[] }>) {
  return (
    <path d={stones.join('')} strokeWidth="0.9" className={`${STONE.arch} ${STONE.archInk}`} />
  );
}

export function DoorStep() {
  return (
    <g>
      <path
        d={door.step}
        strokeWidth="1"
        className="fill-ochre-200 stroke-ochre-800/60 dark:fill-cloud-600 dark:stroke-cloud-950"
      />
      <path d={door.stepEdge} fill="none" strokeWidth="1" className={STONE.joint} />
    </g>
  );
}

export function RoundDoor() {
  const [knobX, knobY] = door.knob;
  return (
    <g>
      <Arch stones={door.arch} />
      <path d={door.frame} strokeWidth="1.2" className={`${DOOR.frame} ${DOOR.ink}`} />
      <path d={door.frameLight} className={DOOR.light} />
      <path d={door.opening} strokeWidth="1.4" className={`${HOLLOW} ${DOOR.ink}`} />
      <path d={door.passage} className="fill-ochre-800/70 dark:fill-ochre-300" />
      <path d={door.passageBack} className="fill-ochre-600/45 dark:fill-ochre-100" />
      <path d={door.leafEdge} className={DOOR.frame} />
      <path d={door.leaf} strokeWidth="1.2" className={`${DOOR.light} ${DOOR.ink}`} />
      <path d={door.planks} fill="none" strokeWidth="1" className={DOOR.ink} />
      <circle
        cx={knobX}
        cy={knobY}
        r="6"
        strokeWidth="1"
        className="fill-ochre-300 stroke-ochre-900 dark:fill-ochre-400"
      />
    </g>
  );
}

function RoundWindows() {
  return (
    <g>
      {windows.map(({ key, arch, frame, glass, bars, glint }) => (
        <g key={key}>
          <Arch stones={arch} />
          <path d={frame} strokeWidth="1" className={`${DOOR.light} ${DOOR.ink}`} />
          <path d={glass} className="fill-cloud-700 dark:fill-ochre-300" />
          <path d={glint} className="fill-sky-200/45 dark:fill-ochre-100/60" />
          <path
            d={bars}
            fill="none"
            strokeWidth="3.4"
            className="stroke-ochre-100 dark:stroke-moss-900"
          />
        </g>
      ))}
    </g>
  );
}

export function Smial() {
  return (
    <g strokeLinejoin="round">
      <Facade name="annex" wall={annex} stone={annexStone} />
      <Facade name="front" wall={front} stone={frontStone} />
      <RoundDoor />
      <RoundWindows />
      <path d={`${annex.fringe}${front.fringe}`} strokeWidth="0.8" className={FRINGE} />
    </g>
  );
}

export function Hearths() {
  return (
    <g className="hidden dark:inline">
      <ellipse
        cx={floorGlow.x}
        cy={floorGlow.y}
        rx={floorGlow.rx}
        ry={floorGlow.ry}
        fill="url(#contact-hearth)"
      />
      {hearths.map(({ x, y, rx, ry }) => (
        <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="url(#contact-hearth)" />
      ))}
    </g>
  );
}
