import type { ContactMessage } from '@portfolio/shared';
import { createTransport, type SendMailOptions } from 'nodemailer';
import type { Env } from '../config/env.js';
import { contactMailHtml, languageNote } from '../templates/contact-mail.js';

export type SendContactMail = (message: ContactMessage) => Promise<void>;

const SECURE_PORT = 465;
const SECOND = 1000;

function contactMailText(message: ContactMessage): string {
  const sender = [`Nombre: ${message.name}`, `Email: ${message.email}`, languageNote(message)];
  return `${sender.filter(Boolean).join('\n')}\n\n${message.message}`;
}

function buildContactMail(message: ContactMessage, from: string, to: string): SendMailOptions {
  return {
    from: { name: 'Portfolio', address: from },
    to,
    replyTo: { name: message.name, address: message.email },
    subject: `[Portfolio] Mensaje de ${message.name}`,
    text: contactMailText(message),
    html: contactMailHtml(message),
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}

const unconfiguredSender: SendContactMail = () => {
  console.warn('Correo sin configurar: el mensaje no se envió.');
  return Promise.resolve();
};

export function createMailSender(env: Env): SendContactMail {
  const { SMTP_USER: user, SMTP_PASS: pass, CONTACT_TO: to } = env;
  if (!user || !pass || !to) return unconfiguredSender;

  const transport = createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === SECURE_PORT,
    requireTLS: env.NODE_ENV === 'production',
    auth: { user, pass },
    connectionTimeout: 10 * SECOND,
    greetingTimeout: 10 * SECOND,
    socketTimeout: 20 * SECOND,
  });

  return async (message) => {
    await transport.sendMail(buildContactMail(message, user, to));
  };
}
