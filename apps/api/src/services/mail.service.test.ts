import { createTransport } from 'nodemailer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parseEnv } from '../config/env.js';
import { createMailSender } from './mail.service.js';

vi.mock('nodemailer');

const baseEnv = { CORS_ORIGIN: 'http://localhost:5173', NODE_ENV: 'test' };
const mailEnv = {
  ...baseEnv,
  SMTP_USER: 'envio@example.com',
  SMTP_PASS: 'abcd efgh ijkl mnop',
  CONTACT_TO: 'yo@example.com',
};
const message = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hola Facundo, me gustaría hablar sobre una propuesta.',
};

const transportSendMail = vi.fn<(options: unknown) => Promise<unknown>>();

beforeEach(() => {
  transportSendMail.mockResolvedValue({});
  vi.mocked(createTransport).mockReturnValue({ sendMail: transportSendMail } as never);
});

afterEach(() => {
  vi.clearAllMocks();
});

describe('createMailSender con credenciales', () => {
  it('arma el correo con from y to fijos, replyTo como objeto, texto y html', async () => {
    await createMailSender(parseEnv(mailEnv))(message);

    expect(transportSendMail).toHaveBeenCalledExactlyOnceWith({
      from: { name: 'Portfolio', address: 'envio@example.com' },
      to: 'yo@example.com',
      replyTo: { name: 'Ada Lovelace', address: 'ada@example.com' },
      subject: '[Portfolio] Mensaje de Ada Lovelace',
      text: `Nombre: Ada Lovelace\nEmail: ada@example.com\n\n${message.message}`,
      html: expect.stringContaining('Ada Lovelace') as string,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
  });

  it('suma el idioma del sitio al texto plano', async () => {
    await createMailSender(parseEnv(mailEnv))({ ...message, lang: 'en' });

    expect(transportSendMail).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        text: `Nombre: Ada Lovelace\nEmail: ada@example.com\nUsó el sitio en inglés.\n\n${message.message}`,
      }),
    );
  });

  it('no manda bcc, cc ni adjuntos', async () => {
    await createMailSender(parseEnv(mailEnv))(message);

    const [options] = transportSendMail.mock.calls[0] ?? [];
    for (const key of ['bcc', 'cc', 'attachments']) {
      expect(options).not.toHaveProperty(key);
    }
  });

  it('abre la conexión con TLS, sin espacios en la contraseña y con tiempos límite', () => {
    createMailSender(parseEnv(mailEnv));

    expect(createTransport).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: 'envio@example.com', pass: 'abcdefghijklmnop' },
        connectionTimeout: expect.any(Number) as number,
        greetingTimeout: expect.any(Number) as number,
        socketTimeout: expect.any(Number) as number,
      }),
    );
  });

  it('propaga el error del transporte para que la API responda 500', async () => {
    transportSendMail.mockRejectedValueOnce(new Error('SMTP caído'));

    await expect(createMailSender(parseEnv(mailEnv))(message)).rejects.toThrow('SMTP caído');
  });
});

describe('createMailSender sin credenciales', () => {
  it('avisa y no abre ninguna conexión', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    await expect(createMailSender(parseEnv(baseEnv))(message)).resolves.toBeUndefined();

    expect(createTransport).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });
});
