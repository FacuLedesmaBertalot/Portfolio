import type { Store } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import type { Env } from '../config/env.js';
import { createRedisCommand } from './redis-command.js';

export type CreateStore = (prefix: string) => Store | undefined;

export const memoryStore: CreateStore = () => undefined;

export function createStoreFactory({
  KV_REST_API_URL: url,
  KV_REST_API_TOKEN: token,
}: Pick<Env, 'KV_REST_API_URL' | 'KV_REST_API_TOKEN'>): CreateStore {
  if (!url || !token) return memoryStore;

  const sendCommand = createRedisCommand(url, token);
  return (prefix) => new RedisStore({ prefix, sendCommand });
}
