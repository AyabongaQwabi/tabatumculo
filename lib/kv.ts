import { Redis } from "@upstash/redis";

const globalForKv = globalThis as typeof globalThis & {
  memoryStore?: Map<string, string>;
};

function getMemoryStore(): Map<string, string> {
  if (!globalForKv.memoryStore) {
    globalForKv.memoryStore = new Map();
  }
  return globalForKv.memoryStore;
}

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function kvGet(key: string): Promise<string | null> {
  const redis = getRedis();
  if (redis) {
    const value = await redis.get<string>(key);
    return value ?? null;
  }
  return getMemoryStore().get(key) ?? null;
}

export async function kvSet(key: string, value: string): Promise<void> {
  const redis = getRedis();
  if (redis) {
    await redis.set(key, value);
    return;
  }
  getMemoryStore().set(key, value);
}

export async function kvSetNx(key: string, value: string): Promise<boolean> {
  const redis = getRedis();
  if (redis) {
    const result = await redis.setnx(key, value);
    return result === 1;
  }
  const store = getMemoryStore();
  if (store.has(key)) return false;
  store.set(key, value);
  return true;
}
