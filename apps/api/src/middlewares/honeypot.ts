import type { RequestHandler } from 'express';
import { z } from 'zod';

const filledTrap = z.object({ website: z.string().min(1) });

export const honeypot: RequestHandler = (req, res, next) => {
  if (filledTrap.safeParse(req.body).success) {
    res.json({ ok: true });
    return;
  }
  next();
};
