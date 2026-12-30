import { describe, expect, it } from 'vitest';
import { parseEnv } from './env.js';

const local = { CORS_ORIGIN: 'http://localhost:5173' };
const mail = { SMTP_USER: 'a@example.com', SMTP_PASS: 'clave', CONTACT_TO: 'b@example.com' };
const redis = { KV_REST_API_URL: 'https://redis.example.com', KV_REST_API_TOKEN: 'token' };

describe('parseEnv', () => {
  it('en local no pide ni correo ni Redis', () => {
    expect(() => parseEnv(local)).not.toThrow();
  });

  it('publicado exige el correo y Redis, aunque falte NODE_ENV', () => {
    expect(() => parseEnv({ ...local, VERCEL: '1' })).toThrow(/SMTP_PASS[\s\S]*KV_REST_API_URL/);
    expect(() => parseEnv({ ...local, ...mail, NODE_ENV: 'production' })).toThrow(/rate limit/);
    expect(() => parseEnv({ ...local, ...mail, ...redis, VERCEL: '1' })).not.toThrow();
  });

  it('rechaza unas credenciales de Redis a medias', () => {
    const half = { ...local, KV_REST_API_URL: redis.KV_REST_API_URL };

    expect(() => parseEnv(half)).toThrow(/KV_REST_API_TOKEN/);
  });
});
