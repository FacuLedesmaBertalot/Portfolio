import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CONTACT_PATH, createTestApp, validMessage } from '../test/contact-app.js';
import { stubRedis } from '../test/fake-redis.js';
import { createStoreFactory, memoryStore } from './rate-limit-store.js';

const redis = { KV_REST_API_URL: 'https://redis.example.com', KV_REST_API_TOKEN: 'token' };

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('createStoreFactory', () => {
  it('sin credenciales de Redis cuenta en memoria', () => {
    expect(createStoreFactory({})).toBe(memoryStore);
  });

  it('comparte los dos límites en Redis entre instancias', async () => {
    const hits = stubRedis();
    const createStore = createStoreFactory(redis);
    const first = createTestApp({ createStore });
    const second = createTestApp({ createStore });

    for (let index = 0; index < 5; index += 1) {
      await request(first.app).post(CONTACT_PATH).send(validMessage).expect(200);
    }
    const blocked = await request(second.app).post(CONTACT_PATH).send(validMessage);

    expect(blocked.status).toBe(429);
    expect(hits.get('rl:day:global')).toBe(5);
    expect([...hits.keys()].some((key) => key.startsWith('rl:ip:'))).toBe(true);
  });

  it('si Redis no responde, rechaza el envío sin mandar el correo', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', () => Promise.reject(new Error('sin conexión')));
    const { app, sendMail } = createTestApp({ createStore: createStoreFactory(redis) });

    const response = await request(app).post(CONTACT_PATH).send(validMessage);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'errors.server' });
    expect(sendMail).not.toHaveBeenCalled();
  });
});
