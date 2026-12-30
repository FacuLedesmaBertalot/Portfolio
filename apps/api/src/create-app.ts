import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Env } from './config/env.js';
import { errorHandler, notFound } from './middlewares/error-handler.js';
import { createContactRouter } from './routes/contact.routes.js';
import { healthRouter } from './routes/health.routes.js';
import type { SendContactMail } from './services/mail.service.js';
import { memoryStore, type CreateStore } from './services/rate-limit-store.js';

export function createApp(
  { CORS_ORIGIN, VERCEL }: Pick<Env, 'CORS_ORIGIN' | 'VERCEL'>,
  sendMail: SendContactMail,
  createStore: CreateStore = memoryStore,
): Express {
  const app = express();

  app.disable('x-powered-by');
  if (VERCEL) app.set('trust proxy', 1);
  app.use(helmet());
  app.use(cors({ origin: CORS_ORIGIN }));

  app.use('/api', healthRouter);
  app.use('/api', createContactRouter(sendMail, createStore));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
