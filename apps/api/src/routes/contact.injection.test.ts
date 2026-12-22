import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { CONTACT_PATH, createTestApp, validMessage, type TestApp } from '../test/contact-app.js';

let context: TestApp;

beforeEach(() => {
  context = createTestApp();
});

function send(body: unknown) {
  return request(context.app)
    .post(CONTACT_PATH)
    .set('Content-Type', 'application/json')
    .send(JSON.stringify(body));
}

describe('saltos de línea y caracteres de control', () => {
  it.each(['Ada\r\nBcc: victima@example.com', 'Ada\nCc: victima@example.com', 'Ada\u0000'])(
    'rechaza el nombre %j',
    async (name) => {
      const response = await send({ ...validMessage, name });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({ fields: { name: 'errors.name.invalid' } });
      expect(context.sendMail).not.toHaveBeenCalled();
    },
  );

  it.each(['ada@example.com\r\nBcc: victima@example.com', 'ada@example.com\nCc: otro@example.com'])(
    'rechaza el email %j',
    async (email) => {
      const response = await send({ ...validMessage, email });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({ fields: { email: 'errors.email.invalid' } });
      expect(context.sendMail).not.toHaveBeenCalled();
    },
  );

  it('rechaza los caracteres que invierten el sentido del texto', async () => {
    const response = await send({ ...validMessage, name: 'Ada\u202Elovelace' });

    expect(response.status).toBe(400);
    expect(context.sendMail).not.toHaveBeenCalled();
  });
});

describe('listas y formatos de dirección', () => {
  it.each([
    'ada@example.com, victima@example.com',
    'ada@example.com;victima@example.com',
    'Ada <ada@example.com>',
    '"ada@example.com, victima"@example.com',
  ])('rechaza el email %j', async (email) => {
    const response = await send({ ...validMessage, email });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ fields: { email: 'errors.email.invalid' } });
    expect(context.sendMail).not.toHaveBeenCalled();
  });
});

describe('claves extra en el cuerpo', () => {
  it('descarta bcc, cc, to, html y attachments: el servicio solo recibe tres campos', async () => {
    const response = await send({
      ...validMessage,
      bcc: 'victima@example.com',
      cc: 'victima@example.com',
      to: 'victima@example.com',
      from: 'otro@example.com',
      html: '<script>alert(1)</script>',
      attachments: [{ filename: 'x.txt', path: '/etc/passwd' }],
    });

    expect(response.status).toBe(200);
    expect(context.sendMail).toHaveBeenCalledExactlyOnceWith(validMessage);
  });

  it('no envía el campo website al servicio de correo', async () => {
    await send({ ...validMessage, website: '' });

    expect(context.sendMail).toHaveBeenCalledExactlyOnceWith(validMessage);
  });
});

describe('honeypot', () => {
  it('responde éxito sin enviar nada si website trae texto', async () => {
    const response = await send({ ...validMessage, website: 'https://spam.example' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('responde éxito aunque el resto del cuerpo sea inválido, para no delatarse ante el bot', async () => {
    const response = await send({ name: 'x', website: 'spam' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
    expect(context.sendMail).not.toHaveBeenCalled();
  });
});

describe('tamaño y forma del cuerpo', () => {
  it('rechaza con 413 un cuerpo de más de 10 kb', async () => {
    const response = await send({ ...validMessage, message: 'a'.repeat(11 * 1024) });

    expect(response.status).toBe(413);
    expect(response.body).toEqual({ error: 'errors.payloadTooLarge' });
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('rechaza con 400 un mensaje de más de 2000 caracteres', async () => {
    const response = await send({ ...validMessage, message: 'a'.repeat(2001) });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ fields: { message: 'errors.message.tooLong' } });
  });

  it.each([[null], [[validMessage]], ['texto'], [42]])(
    'rechaza un cuerpo que no es un objeto (%j)',
    async (body) => {
      const response = await send(body);

      expect(response.status).toBeGreaterThanOrEqual(400);
      expect(response.status).toBeLessThan(500);
      expect(context.sendMail).not.toHaveBeenCalled();
    },
  );

  it.each([{ name: ['Ada', 'Bcc'] }, { name: { toString: 'x' } }, { email: ['a@b.com'] }])(
    'rechaza campos que no son texto (%j)',
    async (override) => {
      const response = await send({ ...validMessage, ...override });

      expect(response.status).toBe(400);
      expect(context.sendMail).not.toHaveBeenCalled();
    },
  );
});
