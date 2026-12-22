import { CONTACT_LIMITS, type ContactMessage } from '@portfolio/shared';
import type { TFunction } from 'i18next';
import type { ContactFailure } from '@/lib/contact/sendContact';

const fieldErrorKeys = [
  'errors.name.required',
  'errors.name.tooShort',
  'errors.name.tooLong',
  'errors.name.invalid',
  'errors.email.required',
  'errors.email.invalid',
  'errors.message.required',
  'errors.message.tooShort',
  'errors.message.tooLong',
  'errors.message.invalid',
  'errors.message.tooManyLinks',
] as const;

type FieldErrorKey = (typeof fieldErrorKeys)[number];

const knownKeys = new Set<string>(fieldErrorKeys);

function isFieldErrorKey(message: string): message is FieldErrorKey {
  return knownKeys.has(message);
}

export function translateFieldError(
  t: TFunction<'contact'>,
  field: keyof ContactMessage,
  message: string | undefined,
): string | undefined {
  if (message === undefined) return undefined;
  return isFieldErrorKey(message) ? t(message, CONTACT_LIMITS[field]) : t('errors.generic');
}

export type FailureReason = 'network' | 'rateLimit' | 'dailyLimit' | 'server';

const failureReasons: Record<ContactFailure, FailureReason> = {
  'errors.network': 'network',
  'errors.rateLimit': 'rateLimit',
  'errors.dailyLimit': 'dailyLimit',
  'errors.validation': 'server',
  'errors.contentType': 'server',
  'errors.payloadTooLarge': 'server',
  'errors.invalidBody': 'server',
  'errors.notFound': 'server',
  'errors.server': 'server',
};

export function failureReason(error: ContactFailure): FailureReason {
  return failureReasons[error];
}
