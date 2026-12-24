import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CONTACT_PATH, createTestApp, validMessage, type TestApp } from '../test/contact-app.js';

let context: TestApp;

beforeEach(() => {
  context = createTestApp();
});

describe('POST /api/contact con datos válidos', () => {
  it('responde ok y envía el mensaje una sola vez', async () => {
    const response = await request(context.app).post(CONTACT_PATH).send(validMessage);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
    expect(context.sendMail).toHaveBeenCalledExactlyOnceWith(validMessage);
  });

  it('recorta los espacios de los campos antes de enviar', async () => {
    await request(context.app)
      .post(CONTACT_PATH)
      .send({
        name: `  ${validMessage.name}  `,
        email: `  ${validMessage.email}  `,
        message: `  ${validMessage.message}  `,
      });

    expect(context.sendMail).toHaveBeenCalledExactlyOnceWith(validMessage);
  });
});

describe('POST /api/contact y el idioma del sitio', () => {
  it.each(['es', 'en'])('pasa el idioma %s al servicio de correo', async (lang) => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .send({ ...validMessage, lang });

    expect(response.status).toBe(200);
    expect(context.sendMail).toHaveBeenCalledExactlyOnceWith({ ...validMessage, lang });
  });

  it('rechaza un idioma que el sitio no tiene', async () => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .send({ ...validMessage, lang: 'fr' });

    expect(response.status).toBe(400);
    expect(context.sendMail).not.toHaveBeenCalled();
  });
});

describe('POST /api/contact con datos inválidos', () => {
  it('devuelve 400 con el error de cada campo y no envía nada', async () => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .send({ name: 'A', email: 'no-es-un-email', message: 'corto' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'errors.validation',
      fields: {
        name: 'errors.name.tooShort',
        email: 'errors.email.invalid',
        message: 'errors.message.tooShort',
      },
    });
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('devuelve 400 si faltan los campos', async () => {
    const response = await request(context.app).post(CONTACT_PATH).send({});

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      error: 'errors.validation',
      fields: {
        name: 'errors.name.required',
        email: 'errors.email.required',
        message: 'errors.message.required',
      },
    });
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('distingue un campo vacío de uno corto', async () => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .send({ name: '', email: '  ', message: '' });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      fields: {
        name: 'errors.name.required',
        email: 'errors.email.required',
        message: 'errors.message.required',
      },
    });
  });

  it('rechaza un mensaje con más de 3 enlaces', async () => {
    const links = 'https://a.com https://b.com https://c.com https://d.com';
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .send({ ...validMessage, message: `Mirá esto: ${links}` });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ fields: { message: 'errors.message.tooManyLinks' } });
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('devuelve 400 con un JSON mal formado', async () => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .set('Content-Type', 'application/json')
      .send('{"name": ');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'errors.invalidBody' });
  });

  it('devuelve 415 si el cuerpo no es JSON', async () => {
    const response = await request(context.app)
      .post(CONTACT_PATH)
      .set('Content-Type', 'text/plain')
      .send('hola');

    expect(response.status).toBe(415);
    expect(response.body).toEqual({ error: 'errors.contentType' });
    expect(context.sendMail).not.toHaveBeenCalled();
  });
});

describe('POST /api/contact y el rate limit', () => {
  it('permite 5 envíos y rechaza el sexto con 429', async () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      const response = await request(context.app).post(CONTACT_PATH).send(validMessage);
      expect(response.status).toBe(200);
    }

    const blocked = await request(context.app).post(CONTACT_PATH).send(validMessage);

    expect(blocked.status).toBe(429);
    expect(blocked.body).toEqual({ error: 'errors.rateLimit' });
    expect(context.sendMail).toHaveBeenCalledTimes(5);
  });

  it('también cuenta los pedidos inválidos', async () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      await request(context.app).post(CONTACT_PATH).send({});
    }

    const blocked = await request(context.app).post(CONTACT_PATH).send(validMessage);

    expect(blocked.status).toBe(429);
    expect(context.sendMail).not.toHaveBeenCalled();
  });

  it('no usa la IP que declara X-Forwarded-For', async () => {
    const spoofedIp = (host: number) => `10.0.0.${String(host)}`;
    for (let attempt = 0; attempt < 5; attempt++) {
      await request(context.app)
        .post(CONTACT_PATH)
        .set('X-Forwarded-For', spoofedIp(attempt))
        .send(validMessage);
    }

    const blocked = await request(context.app)
      .post(CONTACT_PATH)
      .set('X-Forwarded-For', spoofedIp(99))
      .send(validMessage);

    expect(blocked.status).toBe(429);
  });
});

describe('si el servicio de correo falla', () => {
  it('responde 500 genérico, sin filtrar el motivo', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    context.sendMail.mockRejectedValueOnce(new Error('535 Auth failed: pass=secreto'));

    const response = await request(context.app).post(CONTACT_PATH).send(validMessage);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'errors.server' });
    expect(JSON.stringify(response.body)).not.toContain('secreto');
    error.mockRestore();
  });
});
