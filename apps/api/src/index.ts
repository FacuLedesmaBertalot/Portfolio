import type { Express } from 'express';
import { parseEnv, type Env } from './config/env.js';
import { createApp } from './create-app.js';
import { createMailSender } from './services/mail.service.js';
import { createStoreFactory } from './services/rate-limit-store.js';

function readEnv(): Env {
  try {
    return parseEnv(process.env);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

const env = readEnv();
const app: Express = createApp(env, createMailSender(env), createStoreFactory(env));

app.listen(env.PORT, () => {
  console.info(`API escuchando en http://localhost:${String(env.PORT)} (${env.NODE_ENV})`);
});

export default app;
