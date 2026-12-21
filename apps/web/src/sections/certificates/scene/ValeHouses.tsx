import { hearths } from '@/lib/scene/rivendel/houses';
import type { Building, Run, StrokeTone } from '@/lib/scene/rivendel/marks';
import { cx } from '@/lib/ui/cx';
import { HOUSE, HOUSE_INK, HOUSE_LINE } from '@/sections/certificates/scene/valeTones';

const WIDTH: Record<StrokeTone, { line: number; edge?: number }> = {
  beam: { line: 3.2, edge: 4.6 },
  rib: { line: 1.9, edge: 3.1 },
  back: { line: 1.3 },
  fine: { line: 1.1, edge: 1.9 },
  lead: { line: 0.8 },
  ink: { line: 0.6 },
};

function RunShape({ run }: Readonly<{ run: Run }>) {
  if (run.kind === 'face') {
    return <path d={run.d} strokeWidth="0.7" className={cx(HOUSE[run.tone], HOUSE_INK)} />;
  }
  const { line, edge } = WIDTH[run.tone];
  return (
    <g fill="none">
      {edge && <path d={run.d} strokeWidth={edge} className={HOUSE_LINE.edge} />}
      <path d={run.d} strokeWidth={line} className={HOUSE_LINE[run.tone]} />
    </g>
  );
}

function BuildingShape({ building }: Readonly<{ building: Building }>) {
  return (
    <g>
      {building.runs.map((run) => (
        <RunShape key={run.key} run={run} />
      ))}
    </g>
  );
}

export function Buildings({ buildings }: Readonly<{ buildings: readonly Building[] }>) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {buildings.map((building) => (
        <BuildingShape key={building.key} building={building} />
      ))}
    </g>
  );
}

export function Hearths() {
  return (
    <g className="hidden dark:inline">
      {hearths.map(({ x, y, rx, ry }) => (
        <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="url(#certificates-hearth)" />
      ))}
    </g>
  );
}
