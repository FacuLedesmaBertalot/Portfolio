import { z } from 'zod';

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

const FORBIDDEN_IN_LINE = /[\p{Cc}\u2028\u2029\u202A-\u202E\u2066-\u2069]/u;
const FORBIDDEN_IN_TEXT = /[^\P{Cc}\t\n\r]|[\u202A-\u202E\u2066-\u2069]/u;

const name = z
  .string({ error: 'errors.name.required' })
  .trim()
  .min(CONTACT_LIMITS.name.min, { error: 'errors.name.tooShort' })
  .max(CONTACT_LIMITS.name.max, { error: 'errors.name.tooLong' })
  .refine((value) => !FORBIDDEN_IN_LINE.test(value), { error: 'errors.name.invalid' });

const email = z
  .string({ error: 'errors.email.required' })
  .trim()
  .max(CONTACT_LIMITS.email.max, { error: 'errors.email.invalid' })
  .pipe(z.email({ error: 'errors.email.invalid' }));

const message = z
  .string({ error: 'errors.message.required' })
  .trim()
  .min(CONTACT_LIMITS.message.min, { error: 'errors.message.tooShort' })
  .max(CONTACT_LIMITS.message.max, { error: 'errors.message.tooLong' })
  .refine((value) => !FORBIDDEN_IN_TEXT.test(value), { error: 'errors.message.invalid' });

export const contactSchema = z.object({
  name,
  email,
  message,
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
