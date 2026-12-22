import { z } from 'zod';

const blankAsUnset = (value: unknown) => (value === '' ? undefined : value);

const address = z.preprocess(blankAsUnset, z.email().optional());

export const mailEnvShape = {
  SMTP_HOST: z.preprocess(blankAsUnset, z.string().default('smtp.gmail.com')),
  SMTP_PORT: z.preprocess(blankAsUnset, z.coerce.number().int().min(1).max(65535).default(465)),
  SMTP_USER: address,
  SMTP_PASS: z.preprocess(
    blankAsUnset,
    z
      .string()
      .transform((value) => value.replace(/\s/g, ''))
      .pipe(z.string().min(1))
      .optional(),
  ),
  CONTACT_TO: address,
};

export const mailCredentials = ['SMTP_USER', 'SMTP_PASS', 'CONTACT_TO'] as const;
