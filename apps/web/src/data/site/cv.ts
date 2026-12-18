import type { Localized } from '@portfolio/shared';

export interface CvFile {
  available: boolean;
  files: Localized<string>;
}

export const cv: CvFile = {
  available: false,
  files: {
    es: '/cv/CV-Facundo-Ledesma-FullStack-es.pdf',
    en: '/cv/CV-Facundo-Ledesma-FullStack-en.pdf',
  },
};
