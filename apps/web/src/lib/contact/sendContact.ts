import {
  contactErrorResponseSchema,
  type ContactErrorCode,
  type ContactErrorResponse,
  type ContactInput,
} from '@portfolio/shared';
import { apiUrl } from '@/lib/api/apiUrl';

export type ContactFailure = ContactErrorCode | 'errors.network';

export type SendContactResult =
  { ok: true } | { ok: false; error: ContactFailure; fields?: ContactErrorResponse['fields'] };

const TIMEOUT_MS = 15_000;

async function readFailure(response: Response): Promise<SendContactResult> {
  const body: unknown = await response.json().catch(() => null);
  const parsed = contactErrorResponseSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: 'errors.server' };
  return { ok: false, ...parsed.data };
}

export async function sendContact(input: ContactInput): Promise<SendContactResult> {
  try {
    const response = await fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? { ok: true } : await readFailure(response);
  } catch {
    return { ok: false, error: 'errors.network' };
  }
}
