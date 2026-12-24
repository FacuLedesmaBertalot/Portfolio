import { SITE_URL } from '@/data/site/seo';
import { inLanguage } from '@/lib/routing/languagePaths';
import { pageHead, pageUrl, sitePaths, type HeadTag, type PageHead } from '@/lib/seo/pageHead';
import { defaultLanguage, supportedLanguages } from '@/locales';

export interface SiteFile {
  fileName: string;
  source: string;
}

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

const escapeMarkup = (value: string) =>
  value.replaceAll(/[&<>"]/g, (character) => entities[character] ?? character);

function renderTag({ element, attributes }: HeadTag): string {
  const pairs = Object.entries({ ...attributes, 'data-head': '' });
  const rendered = pairs.map(([name, value]) => `${name}="${escapeMarkup(value)}"`);
  return `<${element} ${rendered.join(' ')} />`;
}

function replaceOnce(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) throw new Error(`index.html no tiene ${String(pattern)}`);
  return html.replace(pattern, () => value);
}

function renderPage(template: string, { language, title, tags }: PageHead): string {
  const head = [`<title>${escapeMarkup(title)}</title>`, ...tags.map(renderTag)];
  const localized = replaceOnce(template, /<html lang="[^"]*">/, `<html lang="${language}">`);
  return replaceOnce(localized, /<title>[^<]*<\/title>/, head.join('\n    '));
}

function sitemapEntry(path: string): string[] {
  const links = supportedLanguages.map(
    (language) =>
      `    <xhtml:link rel="alternate" hreflang="${language}" href="${pageUrl(path, language)}" />`,
  );
  return supportedLanguages.map((language) =>
    ['  <url>', `    <loc>${pageUrl(path, language)}</loc>`, ...links, '  </url>'].join('\n'),
  );
}

function sitemap(): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...sitePaths.flatMap(sitemapEntry),
    '</urlset>',
    '',
  ].join('\n');
}

export function siteFiles(template: string): SiteFile[] {
  const pages = supportedLanguages.flatMap((language) =>
    sitePaths.map((path) => ({
      fileName: `${inLanguage(path, language).slice(1)}.html`,
      source: renderPage(template, pageHead(language, path)),
    })),
  );
  return [
    { fileName: 'index.html', source: renderPage(template, pageHead(defaultLanguage, '/')) },
    ...pages,
    { fileName: 'sitemap.xml', source: sitemap() },
    {
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    },
  ];
}
