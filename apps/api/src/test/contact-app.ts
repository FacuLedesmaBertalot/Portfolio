import type { Express } from 'express';
import { vi, type Mock } from 'vitest';
import { createApp } from '../create-app.js';
import type { SendContactMail } from '../services/mail.service.js';
import type { CreateStore } from '../services/rate-limit-store.js';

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

interface TestOptions {
  VERCEL?: string;
  createStore?: CreateStore;
}

export function createTestApp({ VERCEL, createStore }: TestOptions = {}): TestApp {
  const sendMail = vi.fn<SendContactMail>(() => Promise.resolve());
  const app = createApp({ CORS_ORIGIN: 'http://localhost:5173', VERCEL }, sendMail, createStore);
  return { app, sendMail };
}
