import enCommon from './en/common.json';
import enNav from './en/nav.json';
import esCommon from './es/common.json';
import esNav from './es/nav.json';

// Un namespace por sección. Las claves de `es` son la fuente de los tipos (ver i18next.d.ts).
export const resources = {
  es: { common: esCommon, nav: esNav },
  en: { common: enCommon, nav: enNav },
} as const;

export const defaultNS = 'common';
export const defaultLanguage = 'es';
export const supportedLanguages = ['es', 'en'] as const;
