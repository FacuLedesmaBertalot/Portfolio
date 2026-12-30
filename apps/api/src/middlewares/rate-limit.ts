import type { ContactErrorCode } from '@portfolio/shared';
import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import type { CreateStore } from '../services/rate-limit-store.js';
import { sendError } from './send-error.js';

const MINUTE = 60 * 1000;

function limitReached(error: ContactErrorCode): RequestHandler {
  return (_req, res) => {
    sendError(res, 429, { error });
  };
}

export function createIpLimiter(createStore: CreateStore): RequestHandler {
  return rateLimit({
    store: createStore('rl:ip:'),
    windowMs: 15 * MINUTE,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: limitReached('errors.rateLimit'),
  });
}

export function createDailyLimiter(createStore: CreateStore): RequestHandler {
  return rateLimit({
    store: createStore('rl:day:'),
    windowMs: 24 * 60 * MINUTE,
    limit: 50,
    keyGenerator: () => 'global',
    skipFailedRequests: true,
    standardHeaders: false,
    legacyHeaders: false,
    handler: limitReached('errors.dailyLimit'),
  });
}
