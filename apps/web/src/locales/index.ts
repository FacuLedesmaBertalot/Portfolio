import enAbout from './en/about.json';
import enCommon from './en/common.json';
import enHero from './en/hero.json';
import enNav from './en/nav.json';
import enStack from './en/stack.json';
import esAbout from './es/about.json';
import esCommon from './es/common.json';
import esHero from './es/hero.json';
import esNav from './es/nav.json';
import esStack from './es/stack.json';

export const resources = {
  es: { about: esAbout, common: esCommon, hero: esHero, nav: esNav, stack: esStack },
  en: { about: enAbout, common: enCommon, hero: enHero, nav: enNav, stack: enStack },
} as const;

export const defaultNS = 'common';
export const defaultLanguage = 'es';
export const supportedLanguages = ['es', 'en'] as const;
