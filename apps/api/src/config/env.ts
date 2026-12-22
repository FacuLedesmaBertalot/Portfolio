import { z } from 'zod';
import { mailCredentials, mailEnvShape } from './mail.js';

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  CORS_ORIGIN: z.url().refine((value) => new URL(value).origin === value, {
    error: 'debe ser un origen, sin ruta ni barra final (ej: http://localhost:5173)',
  }),
  ...mailEnvShape,
});

const envSchema = baseSchema.superRefine((env, context) => {
  const missing = mailCredentials.filter((key) => !env[key]);
  const partial = missing.length < mailCredentials.length;
  if (missing.length === 0 || (!partial && env.NODE_ENV !== 'production')) return;
  for (const key of missing) {
    context.addIssue({ code: 'custom', path: [key], message: 'falta para enviar el correo' });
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
