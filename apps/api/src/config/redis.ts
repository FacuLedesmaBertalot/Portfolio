import { z } from 'zod';
import { blankAsUnset } from './blank-as-unset.js';

export const redisEnvShape = {
  KV_REST_API_URL: z.preprocess(blankAsUnset, z.url().optional()),
  KV_REST_API_TOKEN: z.preprocess(blankAsUnset, z.string().optional()),
};

export const redisCredentials = ['KV_REST_API_URL', 'KV_REST_API_TOKEN'] as const;
