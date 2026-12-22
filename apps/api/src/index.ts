import { createApp } from './app.js';
import { parseEnv } from './config/env.js';
import { createMailSender } from './services/mail.service.js';

try {
  const env = parseEnv(process.env);

  createApp(env, createMailSender(env)).listen(env.PORT, () => {
    console.info(`API escuchando en http://localhost:${String(env.PORT)} (${env.NODE_ENV})`);
  });
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
