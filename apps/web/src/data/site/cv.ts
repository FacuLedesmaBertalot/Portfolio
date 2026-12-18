import type { Localized } from '@portfolio/shared';

export interface CvFile {
  available: boolean;
  files: Localized<string>;
}

export const cv: CvFile = {
  available: true,
  files: {
    es: '/cv/LedesmaFacundoCV.pdf',
    en: '/cv/LedesmaFacundoCVEn.pdf',
  },
};
