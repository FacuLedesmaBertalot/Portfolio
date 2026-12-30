import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { CONTACT_PATH, createTestApp, validMessage, type TestApp } from '../test/contact-app.js';

async function sendFrom({ app }: TestApp, ip: string): Promise<number> {
  const response = await request(app)
    .post(CONTACT_PATH)
    .set('X-Forwarded-For', ip)
    .send(validMessage);
  return response.status;
}

describe('rate limit detrás del proxy', () => {
  it('en Vercel cuenta cada IP por separado', async () => {
    const testApp = createTestApp({ VERCEL: '1' });

    for (let index = 0; index < 5; index += 1) await sendFrom(testApp, '203.0.113.1');

    expect(await sendFrom(testApp, '203.0.113.1')).toBe(429);
    expect(await sendFrom(testApp, '203.0.113.2')).toBe(200);
  });

  it('fuera de Vercel no confía en X-Forwarded-For', async () => {
    const testApp = createTestApp();

    for (let index = 0; index < 5; index += 1)
      await sendFrom(testApp, `203.0.113.${String(index)}`);

    expect(await sendFrom(testApp, '203.0.113.9')).toBe(429);
  });
});
