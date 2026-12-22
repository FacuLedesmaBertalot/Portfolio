import type { ContactErrorResponse } from '@portfolio/shared';
import type { Response } from 'express';

export function sendError(res: Response, status: number, body: ContactErrorResponse): void {
  res.status(status).json(body);
}
