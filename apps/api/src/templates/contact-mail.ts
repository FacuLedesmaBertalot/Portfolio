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

const escapeHtml = (value: string) =>
  value.replaceAll(/[&<>"']/g, (character) => entities[character] ?? character);

const multiline = (value: string) => escapeHtml(value).replaceAll(/\r\n|\r|\n/g, '<br>');

const row = (style: string, content: string) =>
  `<tr><td style="${FONT};${style}">${content}</td></tr>`;

const text = (style: string, content: string) => `<p style="margin:0;${style}">${content}</p>`;

const skyBand = () =>
  `<tr><td height="6" bgcolor="${color.sky}" style="height:6px;font-size:0;line-height:0">&nbsp;</td></tr>`;

const ring = () =>
  `<div style="width:20px;height:20px;border:6px solid ${color.accent};border-radius:50%;font-size:0;line-height:0">&nbsp;</div>`;

function header({ name, email }: ContactMessage) {
  const title =
    `<h1 style="margin:0;font-size:22px;line-height:29px;color:${color.ink}">${escapeHtml(name)} te escribió</h1>` +
    text(
      `margin-top:4px;font-size:15px;line-height:22px;color:${color.inkMuted}`,
      escapeHtml(email),
    );

  return row(
    `padding:28px 32px 22px;border-bottom:1px solid ${color.line}`,
    `<table ${TABLE} style="table-layout:fixed"><tr>` +
      `<td valign="top" style="${FONT};${WRAP}">${title}</td>` +
      `<td width="48" align="right" valign="top">${ring()}</td>` +
      '</tr></table>',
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
    `padding:18px 32px 20px;background-color:${color.canvas};border-radius:0 0 15px 15px;font-size:14px;line-height:21px;color:${color.inkMuted};${WRAP}`,
    `Para contestar, respondé este correo: la respuesta le llega a ${escapeHtml(message.name)}. ${languageNote(message)}`,
  );
}

export function contactMailHtml(message: ContactMessage): string {
  const card = [skyBand(), header(message), body(message), replyHint(message)].join('');

  return (
    '<!doctype html><html lang="es"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light"></head>' +
    `<body style="margin:0;padding:0;background-color:${color.canvas}">` +
    `<table ${TABLE} bgcolor="${color.canvas}"><tr><td align="center" style="padding:24px 12px">` +
    `<table ${TABLE} bgcolor="${color.surface}" style="max-width:600px;table-layout:fixed;border-collapse:separate;border:1px solid ${color.line};border-radius:16px;overflow:hidden">` +
    `${card}</table></td></tr></table></body></html>`
  );
}
