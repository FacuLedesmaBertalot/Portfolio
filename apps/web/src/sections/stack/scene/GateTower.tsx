import type { Tooth } from '@/lib/scene/blackGate/tooth';
import { cx } from '@/lib/ui/cx';
import { GATE_PEN, GATE_STONE } from '@/sections/stack/scene/gateTones';

interface GateTowerProps {
  tower: Tooth;
  pen?: number;
}

export function GateTower({ tower, pen = 1 }: Readonly<GateTowerProps>) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={tower.body} className={GATE_STONE.mid} />
      <path d={tower.lit} className={GATE_STONE.lit} />
      <path d={tower.dark} className={GATE_STONE.dark} />
      <g fill="none">
        <path d={tower.joints} strokeWidth={0.8 * pen} className={GATE_PEN.joint} />
        <path d={tower.ribs} strokeWidth={0.9 * pen} className={GATE_PEN.groove} />
      </g>
      <path d={tower.hollows} className={GATE_STONE.hollow} />
      <path d={tower.slits} className={GATE_STONE.ember} />
      <g fill="none">
        <path d={tower.jambs} strokeWidth={0.8 * pen} className={GATE_PEN.light} />
        <path d={tower.courses} strokeWidth={1.4 * pen} className={GATE_PEN.groove} />
        <path d={tower.body} strokeWidth={1.2 * pen} className={GATE_PEN.edge} />
      </g>
      <path
        d={tower.spikes}
        strokeWidth={0.8 * pen}
        className={cx(GATE_STONE.mid, GATE_PEN.edge)}
      />
    </g>
  );
}
