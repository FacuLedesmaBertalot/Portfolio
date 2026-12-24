import { supportedLanguages, type Language } from '@/locales';

export const toLanguage = (value: string | undefined): Language | undefined =>
  supportedLanguages.find((language) => language === value);

export const projectRoute = (slug: string) => `/projects/${slug}`;

export function pathWithoutLanguage(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  const rest = toLanguage(segments[0]) ? segments.slice(1) : segments;
  return `/${rest.join('/')}`;
}

export function inLanguage(pathname: string, language: Language): string {
  const path = pathWithoutLanguage(pathname);
  return path === '/' ? `/${language}` : `/${language}${path}`;
}

export const homePath = (language: Language, section?: string) =>
  section ? `/${language}#${section}` : `/${language}`;

export const projectPath = (language: Language, slug: string) =>
  inLanguage(projectRoute(slug), language);
