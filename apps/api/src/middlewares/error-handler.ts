import type { ContactErrorCode } from '@portfolio/shared';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import { z } from 'zod';
import { sendError } from './send-error.js';

const clientErrors = new Map<number, ContactErrorCode>([
  [400, 'errors.invalidBody'],
  [413, 'errors.payloadTooLarge'],
  [415, 'errors.contentType'],
]);

const httpError = z.object({ status: z.number() });

export const notFound: RequestHandler = (_req, res) => {
  sendError(res, 404, { error: 'errors.notFound' });
};

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  const status = httpError.safeParse(error).data?.status ?? 500;
  const code = clientErrors.get(status);
  if (code) {
    sendError(res, status, { error: code });
    return;
  }
  console.error(error instanceof Error ? `${error.name}: ${error.message}` : 'Error desconocido');
  sendError(res, 500, { error: 'errors.server' });
};
