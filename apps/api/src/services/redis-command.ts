import type { RedisReply } from 'rate-limit-redis';
import { z } from 'zod';

const TIMEOUT_MS = 5000;

const value = z.union([z.boolean(), z.number(), z.string()]);
const replySchema = z.union([
  z.object({ error: z.string() }),
  z.object({ result: z.union([value, z.array(value)]) }),
]);

export function createRedisCommand(url: string, token: string) {
  return async (...command: string[]): Promise<RedisReply> => {
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const reply = replySchema.parse(await response.json());
    if ('error' in reply) throw new Error(reply.error);
    return reply.result;
  };
}
