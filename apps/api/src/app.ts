import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Env } from './config/env.js';
import { errorHandler, notFound } from './middlewares/error-handler.js';
import { createContactRouter } from './routes/contact.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { sendContactMail, type SendContactMail } from './services/mail.service.js';

export function createApp(
  { CORS_ORIGIN }: Pick<Env, 'CORS_ORIGIN'>,
  sendMail: SendContactMail = sendContactMail,
): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: CORS_ORIGIN }));

  app.use('/api', healthRouter);
  app.use('/api', createContactRouter(sendMail));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
