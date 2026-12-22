import type { RequestHandler } from 'express';
import { sendError } from './send-error.js';

export const requireJson: RequestHandler = (req, res, next) => {
  if (req.is('application/json')) {
    next();
    return;
  }
  sendError(res, 415, { error: 'errors.contentType' });
};
