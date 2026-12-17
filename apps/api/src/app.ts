import cors from 'cors';
import express, { type Express } from 'express';
import type { Env } from './config/env.js';
import { healthRouter } from './routes/health.routes.js';

export function createApp({ CORS_ORIGIN }: Pick<Env, 'CORS_ORIGIN'>): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors({ origin: CORS_ORIGIN }));
  app.use(express.json());

  app.use('/api', healthRouter);

  return app;
}
