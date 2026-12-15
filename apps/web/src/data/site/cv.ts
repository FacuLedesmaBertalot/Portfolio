export interface CvFile {
  available: boolean;
  href: string;
}

/**
 * El PDF llega con M5: M5-01 lo prepara y M5-02 lo conecta (y elige el idioma). Hasta entonces
 * `available` es `false` y ningún botón de descarga se muestra, para no apuntar a un 404.
 */
export const cv: CvFile = {
  available: false,
  href: '/cv/CV-Facundo-Ledesma-FullStack.pdf',
};
