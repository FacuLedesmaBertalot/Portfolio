/**
 * La foto de Sobre mí. Mientras sea `null` se muestra el hueco reservado. Para sumarla: copiar el
 * archivo a `apps/web/public/about/` (WebP, proporción 4:5, al menos 480 × 600) y poner acá la
 * ruta, por ejemplo `/about/facundo.webp`.
 */
export const profilePhoto: { src: string | null; width: number; height: number } = {
  src: null,
  width: 480,
  height: 600,
};
