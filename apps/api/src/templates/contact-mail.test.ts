import { describe, expect, it } from 'vitest';
import { contactMailHtml } from './contact-mail.js';

const message = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hola Facundo,\nme gustaría hablar sobre una propuesta.',
};

describe('contactMailHtml', () => {
  it('incluye quién escribe, el mensaje y cómo responder', () => {
    const html = contactMailHtml(message);

    expect(html).toContain('Ada Lovelace');
    expect(html).toContain('ada@example.com');
    expect(html).toContain('Hola Facundo,<br>me gustaría hablar sobre una propuesta.');
    expect(html).toContain('la respuesta le llega a Ada Lovelace.');
  });

  it('indica en qué idioma usó el sitio quien escribe', () => {
    expect(contactMailHtml({ ...message, lang: 'es' })).toContain('Usó el sitio en español.');
    expect(contactMailHtml({ ...message, lang: 'en' })).toContain('Usó el sitio en inglés.');
    expect(contactMailHtml(message)).not.toContain('Usó el sitio');
  });

  it('usa los colores principales', () => {
    const html = contactMailHtml(message);

    expect(html).toContain('#f8fafd');
    expect(html).toContain('#58c0f8');
    expect(html).toContain('#d5300a');
  });

  it('muestra como texto las etiquetas escritas en cualquier campo', () => {
    const html = contactMailHtml({
      name: '<b>Ada</b>',
      email: '"ada"&co@example.com',
      message: '<a href="https://example.com">premio</a><img src=x onerror=alert(1)>',
    });

    expect(html).not.toMatch(/<(a|b|img|script)\b/);
    expect(html).toContain('&lt;b&gt;Ada&lt;/b&gt;');
    expect(html).toContain('&quot;ada&quot;&amp;co@example.com');
    expect(html).toContain('&lt;a href=&quot;https://example.com&quot;&gt;premio&lt;/a&gt;');
  });

  it('no carga imágenes, fuentes ni hojas de estilo externas', () => {
    const html = contactMailHtml(message);

    expect(html).not.toMatch(/<(img|link|style|script|iframe)\b|url\(|src=|href=/);
  });
});
