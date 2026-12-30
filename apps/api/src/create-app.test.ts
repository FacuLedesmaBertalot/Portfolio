import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createTestApp } from './test/contact-app.js';

describe('createApp', () => {
  it('responde el health con las cabeceras de seguridad', async () => {
    const response = await request(createTestApp().app).get('/api/health').expect(200);

    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['strict-transport-security']).toContain('max-age=');
    expect(response.headers).not.toHaveProperty('x-powered-by');
  });
});
