import { z } from 'zod';

const DEV_API_URL = 'http://localhost:3000';

const configured: unknown = import.meta.env.VITE_API_URL;

const parsed = z.url().safeParse(configured ?? (import.meta.env.DEV ? DEV_API_URL : undefined));

export const apiUrl = parsed.success ? parsed.data.replace(/\/$/, '') : '';
