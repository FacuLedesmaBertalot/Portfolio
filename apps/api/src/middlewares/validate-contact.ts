import { contactSchema, type ContactErrorResponse } from '@portfolio/shared';
import type { RequestHandler } from 'express';
import { sendError } from './send-error.js';

export const validateContact: RequestHandler = (req, res, next) => {
  const result = contactSchema.safeParse(req.body);
  if (result.success) {
    req.body = result.data;
    next();
    return;
  }
  const fields: NonNullable<ContactErrorResponse['fields']> = {};
  for (const { path, message } of result.error.issues) {
    const field = path[0];
    if (field === 'name' || field === 'email' || field === 'message') fields[field] ??= message;
  }
  sendError(res, 400, { error: 'errors.validation', fields });
};
