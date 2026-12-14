import { kvGet, kvSet } from "@/lib/kv";
import type { ValidatedLineItem } from "@/lib/catalog";

export type OrderStatus = "pending" | "paid" | "failed";

export interface OrderRecord {
  externalId: string;
  items: ValidatedLineItem[];
  status: OrderStatus;
  createdAt: string;
  totalCents: number;
  processedWebhooks: string[];
}

const ORDER_PREFIX = "order:";

export function orderKey(externalId: string): string {
  return `${ORDER_PREFIX}${externalId}`;
}

export async function saveOrder(order: OrderRecord): Promise<void> {
  await kvSet(orderKey(order.externalId), JSON.stringify(order));
}

export async function getOrder(
  externalId: string,
): Promise<OrderRecord | null> {
  const raw = await kvGet(orderKey(externalId));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as OrderRecord;
  } catch {
    return null;
  }
}
