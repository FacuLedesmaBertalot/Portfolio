import { gate, rampart } from '@/lib/scene/blackGate/rampart';
import { cx } from '@/lib/ui/cx';
import { GATE_PEN, GATE_STONE } from '@/sections/stack/scene/gateTones';

function Rampart() {
  return (
    <g>
      <path d={rampart.merlons} strokeWidth="0.6" className={cx(GATE_STONE.mid, GATE_PEN.edge)} />
      <path d={rampart.face} className={GATE_STONE.wall} />
      <path d={rampart.foot} className={GATE_STONE.shade} />
      <path d={rampart.cast} className={GATE_STONE.shade} />
      <g fill="none">
        <path d={rampart.joints} strokeWidth="0.8" className={GATE_PEN.joint} />
        <path d={rampart.courses} strokeWidth="1.1" className={GATE_PEN.groove} />
      </g>
      <path d={rampart.buttresses} className={GATE_STONE.mid} />
      <path d={rampart.lights} fill="none" strokeWidth="0.9" className={GATE_PEN.light} />
    </g>
  );
}

function Gatehouse() {
  return (
    <g>
      <path d={gate.merlons} strokeWidth="0.7" className={cx(GATE_STONE.dark, GATE_PEN.edge)} />
      <path d={gate.house} className={GATE_STONE.dark} />
      <path d={gate.doors} className={GATE_STONE.iron} />
      <g fill="none">
        <path d={gate.courses} strokeWidth="1" className={GATE_PEN.groove} />
        <path d={gate.ribs} strokeWidth="1.1" className={GATE_PEN.iron} />
        <path d={gate.bands} strokeWidth="2" className={GATE_PEN.iron} />
        <path d={gate.seam} strokeWidth="1.3" className={GATE_PEN.ember} />
      </g>
      <path d={gate.lintel} className={GATE_STONE.mid} />
      <path d={gate.piers} strokeWidth="1" className={cx(GATE_STONE.mid, GATE_PEN.edge)} />
      <path d={gate.pierLights} fill="none" strokeWidth="1" className={GATE_PEN.light} />
    </g>
  );
}

export function GateWall() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Rampart />
      <Gatehouse />
    </g>
  );
}
