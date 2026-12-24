import { z } from 'zod';

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000, links: 3 },
} as const;

const FORBIDDEN_IN_LINE = /[\p{Cc}\u2028\u2029\u202A-\u202E\u2066-\u2069]/u;
const FORBIDDEN_IN_TEXT = /[^\P{Cc}\t\n\r]|[\u202A-\u202E\u2066-\u2069]/u;

const LINK = /(?:https?:\/\/(?:www\.)?|www\.)/gi;

const countLinks = (value: string) => value.match(LINK)?.length ?? 0;

const name = z
  .string({ error: 'errors.name.required' })
  .trim()
  .min(1, { error: 'errors.name.required' })
  .min(CONTACT_LIMITS.name.min, { error: 'errors.name.tooShort' })
  .max(CONTACT_LIMITS.name.max, { error: 'errors.name.tooLong' })
  .refine((value) => !FORBIDDEN_IN_LINE.test(value), { error: 'errors.name.invalid' });

const email = z
  .string({ error: 'errors.email.required' })
  .trim()
  .min(1, { error: 'errors.email.required' })
  .max(CONTACT_LIMITS.email.max, { error: 'errors.email.invalid' })
  .pipe(z.email({ error: 'errors.email.invalid' }));

const message = z
  .string({ error: 'errors.message.required' })
  .trim()
  .min(1, { error: 'errors.message.required' })
  .min(CONTACT_LIMITS.message.min, { error: 'errors.message.tooShort' })
  .max(CONTACT_LIMITS.message.max, { error: 'errors.message.tooLong' })
  .refine((value) => !FORBIDDEN_IN_TEXT.test(value), { error: 'errors.message.invalid' })
  .refine((value) => countLinks(value) <= CONTACT_LIMITS.message.links, {
    error: 'errors.message.tooManyLinks',
  });

export const contactSchema = z.object({
  name,
  email,
  message,
  website: z.string().optional(),
  lang: z.enum(['es', 'en']).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactMessage = Omit<ContactInput, 'website'>;

export type ContactField = keyof typeof CONTACT_LIMITS;

export const CONTACT_ERROR_CODES = [
  'errors.validation',
  'errors.rateLimit',
  'errors.dailyLimit',
  'errors.contentType',
  'errors.payloadTooLarge',
  'errors.invalidBody',
  'errors.notFound',
  'errors.server',
] as const;

export type ContactErrorCode = (typeof CONTACT_ERROR_CODES)[number];

export const contactErrorResponseSchema = z.object({
  error: z.enum(CONTACT_ERROR_CODES),
  fields: z
    .object({ name: z.string(), email: z.string(), message: z.string() })
    .partial()
    .optional(),
});

export type ContactErrorResponse = z.infer<typeof contactErrorResponseSchema>;
