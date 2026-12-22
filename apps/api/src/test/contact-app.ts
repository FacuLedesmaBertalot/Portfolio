import type { Express } from 'express';
import { vi, type Mock } from 'vitest';
import { createApp } from '../app.js';
import type { SendContactMail } from '../services/mail.service.js';

export const CONTACT_PATH = '/api/contact';

export const validMessage = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hola Facundo, me gustaría hablar sobre una propuesta.',
};

export interface TestApp {
  app: Express;
  sendMail: Mock<SendContactMail>;
}

export function createTestApp(): TestApp {
  const sendMail = vi.fn<SendContactMail>(() => Promise.resolve());
  const app = createApp({ CORS_ORIGIN: 'http://localhost:5173' }, sendMail);
  return { app, sendMail };
}
