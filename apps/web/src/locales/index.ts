import enAbout from './en/about.json';
import enCertificates from './en/certificates.json';
import enCommon from './en/common.json';
import enContact from './en/contact.json';
import enHero from './en/hero.json';
import enNav from './en/nav.json';
import enProjects from './en/projects.json';
import enStack from './en/stack.json';
import esAbout from './es/about.json';
import esCertificates from './es/certificates.json';
import esCommon from './es/common.json';
import esContact from './es/contact.json';
import esHero from './es/hero.json';
import esNav from './es/nav.json';
import esProjects from './es/projects.json';
import esStack from './es/stack.json';

export const resources = {
  es: {
    about: esAbout,
    certificates: esCertificates,
    common: esCommon,
    contact: esContact,
    hero: esHero,
    nav: esNav,
    projects: esProjects,
    stack: esStack,
  },
  en: {
    about: enAbout,
    certificates: enCertificates,
    common: enCommon,
    contact: enContact,
    hero: enHero,
    nav: enNav,
    projects: enProjects,
    stack: enStack,
  },
} as const;

export const defaultNS = 'common';
export const defaultLanguage = 'es';
export const supportedLanguages = ['es', 'en'] as const;
export type Language = (typeof supportedLanguages)[number];
