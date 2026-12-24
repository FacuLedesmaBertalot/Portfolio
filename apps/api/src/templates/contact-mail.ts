import type { ContactMessage } from '@portfolio/shared';

const color = {
  canvas: '#f8fafd',
  surface: '#ffffff',
  sky: '#58c0f8',
  accent: '#d5300a',
  ink: '#0d1a24',
  inkMuted: '#50606e',
  line: '#e3e9ee',
} as const;

const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const languageNames: Record<NonNullable<ContactMessage['lang']>, string> = {
  es: 'español',
  en: 'inglés',
};

const FONT = 'font-family:Arial,Helvetica,sans-serif';
const TABLE = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
const WRAP = 'word-break:break-word;overflow-wrap:anywhere';
const STRIPES = 32;
const stripeColors = [color.sky, color.surface, color.accent, color.surface];

const escapeHtml = (value: string) =>
  value.replaceAll(/[&<>"']/g, (character) => entities[character] ?? character);

const multiline = (value: string) => escapeHtml(value).replaceAll(/\r\n|\r|\n/g, '<br>');

const row = (style: string, content: string) =>
  `<tr><td style="${FONT};${style}">${content}</td></tr>`;

const text = (style: string, content: string) => `<p style="margin:0;${style}">${content}</p>`;

function airmailStripe() {
  const cells = Array.from({ length: STRIPES }, (_, index) => {
    const fill = stripeColors[index % stripeColors.length] ?? color.surface;
    return `<td height="8" bgcolor="${fill}" style="height:8px;font-size:0;line-height:0">&nbsp;</td>`;
  }).join('');
  return `<tr><td><table ${TABLE}><tr>${cells}</tr></table></td></tr>`;
}

function header() {
  return row(
    `padding:28px 32px;background-color:${color.sky};color:${color.ink}`,
    `<h1 style="margin:0 0 6px;font-size:24px;line-height:30px">Tenés un mensaje nuevo</h1>` +
      text(
        'font-size:15px;line-height:22px',
        'Te escribieron desde el formulario de tu portfolio.',
      ),
  );
}

function sender({ name, email }: ContactMessage) {
  return row(
    `padding:24px 32px 20px;border-bottom:1px solid ${color.line};${WRAP}`,
    text(`font-size:18px;font-weight:bold;color:${color.ink}`, escapeHtml(name)) +
      text(`margin-top:4px;font-size:15px;color:${color.inkMuted}`, escapeHtml(email)),
  );
}

function body({ message }: ContactMessage) {
  return row(
    `padding:24px 32px;font-size:16px;line-height:26px;color:${color.ink};white-space:pre-wrap;${WRAP}`,
    multiline(message),
  );
}

export const languageNote = ({ lang }: ContactMessage) =>
  lang ? `Usó el sitio en ${languageNames[lang]}.` : '';

function replyHint(message: ContactMessage) {
  return row(
    `padding:18px 32px 22px;border-top:1px solid ${color.line};font-size:14px;line-height:21px;color:${color.accent};${WRAP}`,
    `Para contestar, respondé este correo: la respuesta le llega a ${escapeHtml(message.name)}. ${languageNote(message)}`,
  );
}

export function contactMailHtml(message: ContactMessage): string {
  const card = [
    airmailStripe(),
    header(),
    sender(message),
    body(message),
    replyHint(message),
    airmailStripe(),
  ].join('');

  return (
    '<!doctype html><html lang="es"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light"></head>' +
    `<body style="margin:0;padding:0;background-color:${color.canvas}">` +
    `<table ${TABLE} bgcolor="${color.canvas}"><tr><td align="center" style="padding:24px 12px">` +
    `<table ${TABLE} bgcolor="${color.surface}" style="max-width:600px;table-layout:fixed;border:1px solid ${color.line}">` +
    `${card}</table></td></tr></table></body></html>`
  );
}
