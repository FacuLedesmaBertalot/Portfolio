import { vi } from 'vitest';

export function stubRedis(): Map<string, number> {
  const hits = new Map<string, number>();
  vi.stubGlobal('fetch', (_url: string, { body }: { body: string }) => {
    const [name = '', first = '', , key = first] = JSON.parse(body) as string[];
    if (name === 'SCRIPT') return Promise.resolve(Response.json({ result: 'sha' }));
    const total = (hits.get(key) ?? 0) + (name === 'DECR' ? -1 : 1);
    hits.set(key, total);
    return Promise.resolve(Response.json({ result: name === 'DECR' ? total : [total, 60_000] }));
  });
  return hits;
}
