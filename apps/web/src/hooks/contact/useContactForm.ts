import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactInput, type ContactMessage } from '@portfolio/shared';
import { useState } from 'react';
import { useForm, type UseFormSetError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { failureReason, translateFieldError, type FailureReason } from '@/lib/contact/formMessages';
import { sendContact, type SendContactResult } from '@/lib/contact/sendContact';

export type ContactStatus =
  { kind: 'idle' } | { kind: 'sent' } | { kind: 'failed'; reason: FailureReason };

const IDLE: ContactStatus = { kind: 'idle' };
const SENT: ContactStatus = { kind: 'sent' };

const fieldNames = [
  'name',
  'email',
  'message',
] as const satisfies readonly (keyof ContactMessage)[];

function showServerFields(
  setError: UseFormSetError<ContactInput>,
  fields: Extract<SendContactResult, { ok: false }>['fields'],
): boolean {
  let shown = false;
  for (const field of fieldNames) {
    const message = fields?.[field];
    if (message === undefined) continue;
    setError(field, { type: 'server', message }, { shouldFocus: !shown });
    shown = true;
  }
  return shown;
}

export function useContactForm() {
  const { t } = useTranslation('contact');
  const [status, setStatus] = useState<ContactStatus>(IDLE);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '', website: '' },
    mode: 'onTouched',
  });

  const submit = handleSubmit(async (values) => {
    setStatus(IDLE);
    const result = await sendContact(values);
    if (result.ok) {
      reset();
      setStatus(SENT);
      return;
    }
    if (!showServerFields(setError, result.fields)) {
      setStatus({ kind: 'failed', reason: failureReason(result.error) });
    }
  });

  const fieldError = (field: keyof ContactMessage) =>
    translateFieldError(t, field, errors[field]?.message);

  return { register, submit, fieldError, status, isSending: isSubmitting };
}
