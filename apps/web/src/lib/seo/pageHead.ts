import { projects } from '@/data/projects/projects';
import { ogLocales, shareImage, SITE_URL } from '@/data/site/seo';
import { inLanguage, projectRoute } from '@/lib/routing/languagePaths';
import { defaultLanguage, resources, supportedLanguages, type Language } from '@/locales';

export interface HeadTag {
  element: 'meta' | 'link';
  attributes: Record<string, string>;
}

export interface PageHead {
  language: Language;
  title: string;
  tags: HeadTag[];
}

interface Page {
  path: string;
  title: string;
  description: string;
}

export const sitePaths = ['/', ...projects.map((project) => projectRoute(project.slug))];

const meta = (name: string, content: string): HeadTag => ({
  element: 'meta',
  attributes: { name, content },
});

const openGraph = (property: string, content: string): HeadTag => ({
  element: 'meta',
  attributes: { property: `og:${property}`, content },
});

const alternate = (hreflang: string, href: string): HeadTag => ({
  element: 'link',
  attributes: { rel: 'alternate', hreflang, href },
});

export const pageUrl = (path: string, language: Language) =>
  `${SITE_URL}${inLanguage(path, language)}`;

const titled = (first: string, second: string) => `${first} · ${second}`;

function findPage(language: Language, path: string): Page | undefined {
  const { common, hero } = resources[language];
  if (path === '/') {
    const title = titled(common.brand, hero.role.fullstack);
    return { path, title, description: common.seo.description };
  }
  const project = projects.find((item) => projectRoute(item.slug) === path);
  if (!project) return undefined;
  const title = titled(project.title[language], common.brand);
  return { path, title, description: project.description[language] };
}

const shareImageTags = (alt: string): HeadTag[] => [
  openGraph('image', `${SITE_URL}${shareImage.path}`),
  openGraph('image:width', String(shareImage.width)),
  openGraph('image:height', String(shareImage.height)),
  openGraph('image:alt', alt),
  meta('twitter:card', 'summary_large_image'),
];

function pageTags(language: Language, { path, title, description }: Page): HeadTag[] {
  const url = pageUrl(path, language);
  const others = supportedLanguages.filter((other) => other !== language);
  return [
    meta('description', description),
    { element: 'link', attributes: { rel: 'canonical', href: url } },
    ...supportedLanguages.map((other) => alternate(other, pageUrl(path, other))),
    alternate('x-default', pageUrl(path, defaultLanguage)),
    openGraph('type', 'website'),
    openGraph('site_name', resources[language].common.brand),
    openGraph('title', title),
    openGraph('description', description),
    openGraph('url', url),
    openGraph('locale', ogLocales[language]),
    ...others.map((other) => openGraph('locale:alternate', ogLocales[other])),
    ...shareImageTags(resources[language].common.seo.imageAlt),
  ];
}

export function pageHead(language: Language, path: string): PageHead {
  const page = findPage(language, path);
  if (page) return { language, title: page.title, tags: pageTags(language, page) };
  const { title } = resources[language].common.notFound;
  return { language, title, tags: [meta('robots', 'noindex')] };
}
