// La piedra negra de Barad-dûr, de día y de noche: las caras que miran a la luz, las de costado,
// lo hundido y la sombra, más los trazos de pluma. De noche todo sube un paso, para que la torre
// se recorte contra el cielo oscuro en vez de perderse.

export const STONE = {
  lit: 'fill-cloud-500 dark:fill-cloud-600',
  sheen: 'fill-cloud-600 dark:fill-cloud-700',
  mid: 'fill-cloud-700 dark:fill-cloud-800',
  deep: 'fill-cloud-800 dark:fill-cloud-900',
  dark: 'fill-cloud-900 dark:fill-cloud-900',
  hollow: 'fill-cloud-950',
  shade: 'fill-cloud-950/40 dark:fill-cloud-950/50',
  glow: 'fill-cloud-400/15 dark:fill-cloud-500/10',
} as const;

export const PEN = {
  light: 'stroke-cloud-400 dark:stroke-cloud-500',
  rib: 'stroke-cloud-700 dark:stroke-cloud-800',
  groove: 'stroke-cloud-950/85',
  edge: 'stroke-cloud-950 dark:stroke-cloud-500/70',
} as const;
