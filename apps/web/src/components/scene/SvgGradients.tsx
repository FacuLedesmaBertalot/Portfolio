export type Stop = readonly [offset: number, className: string, opacity?: number];

interface WashProps {
  id: string;
  stops: readonly Stop[];
  /**
   * De dónde a dónde va la aguada, en unidades del `viewBox`. Por defecto, del borde de arriba al
   * de abajo de la forma que pinta.
   */
  span?: readonly [top: number, bottom: number];
}

/** Una aguada vertical: los tonos de `stops`, de arriba hacia abajo. */
export function Wash({ id, stops, span }: Readonly<WashProps>) {
  const extent = span
    ? { gradientUnits: 'userSpaceOnUse', y1: span[0], y2: span[1] }
    : { y1: 0, y2: 1 };
  return (
    <linearGradient id={id} x1="0" x2="0" {...extent}>
      {stops.map(([offset, className, opacity = 1]) => (
        <stop
          key={offset}
          offset={offset}
          stopColor="currentColor"
          stopOpacity={opacity}
          className={className}
        />
      ))}
    </linearGradient>
  );
}

interface BloomProps {
  id: string;
  className: string;
  core: number;
  hold?: number;
}

export function Bloom({ id, className, core, hold = 0.55 }: Readonly<BloomProps>) {
  return (
    <radialGradient id={id} className={className}>
      <stop offset="0" stopColor="currentColor" stopOpacity={core} />
      <stop
        offset={hold}
        stopColor="currentColor"
        stopOpacity={core * (hold > 0.6 ? 0.85 : 0.45)}
      />
      <stop offset="1" stopColor="currentColor" stopOpacity="0" />
    </radialGradient>
  );
}
