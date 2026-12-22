import express, { Router } from 'express';
import { createContactController } from '../controllers/contact.controller.js';
import { honeypot } from '../middlewares/honeypot.js';
import { createDailyLimiter, createIpLimiter } from '../middlewares/rate-limit.js';
import { requireJson } from '../middlewares/require-json.js';
import { validateContact } from '../middlewares/validate-contact.js';
import type { SendContactMail } from '../services/mail.service.js';

export function createContactRouter(sendMail: SendContactMail): Router {
  const router = Router();

  router.post(
    '/contact',
    createIpLimiter(),
    requireJson,
    express.json({ limit: '10kb' }),
    honeypot,
    validateContact,
    createDailyLimiter(),
    createContactController(sendMail),
  );

  return router;
}
