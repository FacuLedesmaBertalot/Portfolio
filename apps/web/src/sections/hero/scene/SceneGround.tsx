import { SCENE } from '@/lib/scene/sceneGeometry';
import {
  grassDark,
  grassLight,
  paperEdge,
  plain,
  plainDark,
  plainLight,
  plainStreaks,
  road,
  stones,
} from '@/lib/scene/sceneGround';

// La franja donde la acuarela se desvanece en el papel, justo encima del borde irregular. Sobra
// por debajo del borde, así el cursor (que corre la capa hasta 10 unidades) nunca deja ver un corte.
const FADE = { top: 428, height: 44 };

/**
 * El primer plano: la llanura de pasto seco en ocre, un camino claro, piedras oscuras y, abajo,
 * el borde de la hoja. Es estático: miles de trazos, dibujados una sola vez.
 */
export function SceneGround() {
  return (
    <g>
      <path d={plain} fill="url(#hero-plain)" />
      <g clipPath="url(#hero-plain-clip)">
        <path d={plainDark} className="fill-ochre-500/20 dark:fill-cloud-950/30" />
        <path d={plainLight} className="fill-ochre-100/40 dark:fill-ochre-800/30" />
      </g>
      <path
        d={road}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-cloud-50/70 dark:stroke-ochre-700/40"
      />
      <g fill="none" strokeLinecap="round">
        <path
          d={plainStreaks}
          strokeWidth="1.6"
          className="stroke-ochre-500/25 dark:stroke-cloud-950/40"
        />
        <path
          d={grassDark}
          strokeWidth="0.7"
          className="stroke-ochre-600/45 dark:stroke-ochre-700/50"
        />
        <path
          d={grassLight}
          strokeWidth="0.7"
          className="stroke-ochre-100/70 dark:stroke-ochre-500/30"
        />
      </g>
      {stones.map(({ key, cast, body, shade, light }) => (
        <g key={key}>
          <path d={cast} className="fill-ochre-800/35 dark:fill-cloud-950/60" />
          <path d={body} className="fill-cloud-700 dark:fill-cloud-800" />
          <path d={shade} className="fill-cloud-900/55 dark:fill-cloud-950/70" />
          <path d={light} className="fill-ochre-200/40 dark:fill-cloud-600/35" />
        </g>
      ))}
      <rect
        x={-SCENE.bleed}
        y={FADE.top}
        width={SCENE.width + SCENE.bleed * 2}
        height={FADE.height}
        fill="url(#hero-paper)"
      />
      <path d={paperEdge} className="fill-canvas" />
    </g>
  );
}
