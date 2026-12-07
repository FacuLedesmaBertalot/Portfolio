import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  // Sin valor por defecto a propósito: un CORS abierto por olvido es peor que un error al arrancar.
  CORS_ORIGIN: z
    .url()
    .refine((value) => new URL(value).origin === value, {
      error: 'debe ser un origen, sin ruta ni barra final (ej: http://localhost:5173)',
    }),
})

export type Env = z.infer<typeof envSchema>

/** Valida las variables de entorno y falla con un mensaje legible si alguna falta o es inválida. */
export function parseEnv(source: NodeJS.ProcessEnv): Env {
  const result = envSchema.safeParse(source)
  if (!result.success) {
    throw new Error(`Variables de entorno inválidas:\n${z.prettifyError(result.error)}`)
  }
  return result.data
}
