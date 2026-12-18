import type { RockBlock } from '@/lib/scene/stone/blocks';

export interface RockTones {
  top: string;
  warmTop: string;
  front: string;
  side: string;
  strata: string;
  edge: string;
}

interface RockHeapProps {
  blocks: readonly RockBlock[];
  tones: RockTones;
  pen?: number;
}

export function RockHeap({ blocks, tones, pen = 1 }: Readonly<RockHeapProps>) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {blocks.map(({ key, warm, top, front, side, strata, edges }) => (
        <g key={key}>
          <path d={front} className={tones.front} />
          <path d={side} className={tones.side} />
          <path d={top} className={warm ? tones.warmTop : tones.top} />
          <path d={strata} fill="none" strokeWidth={0.9 * pen} className={tones.strata} />
          <path d={edges} fill="none" strokeWidth={1.2 * pen} className={tones.edge} />
        </g>
      ))}
    </g>
  );
}
