import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactField, type ContactInput } from '@portfolio/shared';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useForm, type UseFormSetError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks/i18n/useLanguage';
import { failureReason, translateFieldError, type FailureReason } from '@/lib/contact/formMessages';
import { sendContact, type SendContactResult } from '@/lib/contact/sendContact';

export type ContactStatus =
  | { kind: 'idle' }
  | { kind: 'sent'; email: string; message: string }
  | { kind: 'failed'; reason: FailureReason };

const IDLE: ContactStatus = { kind: 'idle' };

const fieldNames = ['message', 'name', 'email'] as const satisfies readonly ContactField[];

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
  const language = useLanguage();
  const [status, setStatus] = useState<ContactStatus>(IDLE);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '', website: '' },
    mode: 'onTouched',
  });

  const submit = handleSubmit(async (values) => {
    setStatus(IDLE);
    const result = await sendContact({ ...values, lang: language });
    if (result.ok) {
      reset();
      setStatus({ kind: 'sent', email: values.email, message: values.message });
      return;
    }
    if (!showServerFields(setError, result.fields)) {
      setStatus({ kind: 'failed', reason: failureReason(result.error) });
    }
  });

  const writeAgain = () => {
    flushSync(() => {
      setStatus(IDLE);
    });
    setFocus('message');
  };

  const fieldError = (field: ContactField) => translateFieldError(t, field, errors[field]?.message);

  return { register, submit, fieldError, status, writeAgain, isSending: isSubmitting };
}

export type ContactFormState = ReturnType<typeof useContactForm>;
