import type { ContactErrorCode } from '@portfolio/shared';
import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { sendError } from './send-error.js';

const MINUTE = 60 * 1000;

function limitReached(error: ContactErrorCode): RequestHandler {
  return (_req, res) => {
    sendError(res, 429, { error });
  };
}

export function createIpLimiter(): RequestHandler {
  return rateLimit({
    windowMs: 15 * MINUTE,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: limitReached('errors.rateLimit'),
  });
}

export function createDailyLimiter(): RequestHandler {
  return rateLimit({
    windowMs: 24 * 60 * MINUTE,
    limit: 50,
    keyGenerator: () => 'global',
    skipFailedRequests: true,
    standardHeaders: false,
    legacyHeaders: false,
    handler: limitReached('errors.dailyLimit'),
  });
}
