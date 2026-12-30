import { z } from 'zod';
import { mailCredentials, mailEnvShape } from './mail.js';
import { redisCredentials, redisEnvShape } from './redis.js';

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  CORS_ORIGIN: z.url().refine((value) => new URL(value).origin === value, {
    error: 'debe ser un origen, sin ruta ni barra final (ej: http://localhost:5173)',
  }),
  VERCEL: z.string().optional(),
  ...mailEnvShape,
  ...redisEnvShape,
});

const credentialGroups = [
  { keys: mailCredentials, message: 'falta para enviar el correo' },
  { keys: redisCredentials, message: 'falta para el rate limit' },
];

const envSchema = baseSchema.superRefine((env, context) => {
  const isDeployed = env.NODE_ENV === 'production' || env.VERCEL !== undefined;
  for (const { keys, message } of credentialGroups) {
    const missing = keys.filter((key) => !env[key]);
    if (!isDeployed && missing.length === keys.length) continue;
    for (const key of missing) context.addIssue({ code: 'custom', path: [key], message });
  }
});

export type Env = z.infer<typeof envSchema>;

export function parseEnv(source: NodeJS.ProcessEnv): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Variables de entorno inválidas:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
