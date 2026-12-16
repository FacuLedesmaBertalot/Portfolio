import {
  couloirs,
  rockGullies,
  rockHatch,
  rockShade,
  rockShards,
  rockWarmth,
  shadeHatch,
  shadowFace,
  volcano,
  volcanoEdge,
} from '@/lib/scene/mountainScene';

/**
 * La roca del volcán, como una acuarela con pluma: una aguada clara que se entibia hacia la base,
 * canaletas y una cara en sombra en gris frío, sombreado a lápiz que sigue la pendiente y grietas
 * que bajan desde la cresta. Es estática: se dibuja una sola vez.
 */
export function VolcanoBody() {
  return (
    <g>
      <path d={volcano} fill="url(#hero-rock)" />
      <g clipPath="url(#hero-rock-clip)" mask="url(#hero-foot-mask)">
        <path d={rockWarmth} className="fill-ochre-300/35 dark:fill-ochre-900/40" />
        <path d={rockShade} className="fill-cloud-400/30 dark:fill-cloud-950/35" />
        <path d={couloirs} className="fill-cloud-500/30 dark:fill-cloud-950/50" />
        <path d={shadowFace} className="fill-cloud-500/50 dark:fill-cloud-950/65" />
        <path d={rockShards} className="fill-cloud-700/30 dark:fill-cloud-950/55" />
        <g fill="none" strokeLinecap="round">
          <path
            d={rockHatch}
            strokeWidth="0.9"
            className="stroke-cloud-700/25 dark:stroke-cloud-600/15"
          />
          <path
            d={rockGullies}
            strokeWidth="1"
            className="stroke-cloud-700/45 dark:stroke-cloud-950/50"
          />
        </g>
        <path
          d={shadeHatch}
          fill="none"
          strokeWidth="1"
          strokeLinecap="round"
          clipPath="url(#hero-shade-clip)"
          className="stroke-cloud-800/35 dark:stroke-cloud-950/40"
        />
      </g>
      {/* El borde: el agua se junta en el filo y lo oscurece, como en una aguada. */}
      <path
        d={volcanoEdge}
        fill="none"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="stroke-cloud-700/55 dark:stroke-cloud-500/40"
      />
    </g>
  );
}
