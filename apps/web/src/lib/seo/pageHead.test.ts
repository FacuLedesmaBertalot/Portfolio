import { describe, expect, it } from 'vitest';
import { pageHead, sitePaths } from '@/lib/seo/pageHead';
import { supportedLanguages, type Language } from '@/locales';

function content(language: Language, path: string, key: string) {
  const { tags } = pageHead(language, path);
  const tag = tags.find(({ attributes }) => [attributes.property, attributes.name].includes(key));
  return tag?.attributes.content;
}

describe('pageHead', () => {
  it.each(supportedLanguages)('suma la imagen para compartir a cada página en %s', (language) => {
    for (const path of sitePaths) {
      expect(content(language, path, 'og:image')).toBe(
        'https://devledesmabertalot.vercel.app/og.jpg',
      );
      expect(content(language, path, 'og:image:alt')).toContain('Software Developer');
      expect(content(language, path, 'twitter:card')).toBe('summary_large_image');
    }
  });

  it('no la suma a una página que no existe', () => {
    expect(content('es', '/no-existe', 'og:image')).toBeUndefined();
  });
});
