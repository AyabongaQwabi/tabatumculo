import { kvGet, kvSet, kvSetNx } from "@/lib/kv";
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
const WEBHOOK_PREFIX = "webhook:";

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

export async function markOrderStatus(
  externalId: string,
  status: OrderStatus,
): Promise<OrderRecord | null> {
  const order = await getOrder(externalId);
  if (!order) return null;
  order.status = status;
  await saveOrder(order);
  return order;
}

/** Returns true if this webhook id was newly recorded (not a duplicate). */
export async function claimWebhookEvent(webhookId: string): Promise<boolean> {
  return kvSetNx(`${WEBHOOK_PREFIX}${webhookId}`, "1");
}
