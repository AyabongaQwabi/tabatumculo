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
    // The client parses stored JSON for us; callers here expect the string.
    const value = await redis.get<unknown>(key);
    if (value == null) return null;
    return typeof value === "string" ? value : JSON.stringify(value);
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

