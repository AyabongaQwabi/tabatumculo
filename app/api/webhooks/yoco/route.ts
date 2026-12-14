import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { getOrder, saveOrder } from "@/lib/orders";
import { notifyOwner } from "@/lib/whatsapp";

export const runtime = "nodejs";

const REPLAY_WINDOW_MS = 3 * 60 * 1000;

function verifySignature(
  rawBody: string,
  webhookId: string,
  webhookTimestamp: string,
  webhookSignature: string,
  secret: string,
): boolean {
  const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const secretBytes = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", secretBytes)
    .update(signedContent)
    .digest("base64");

  const signatures = webhookSignature
    .split(" ")
    .map((part) => part.replace(/^v1,/, ""));

  for (const sig of signatures) {
    try {
      const sigBuf = Buffer.from(sig, "base64");
      const expBuf = Buffer.from(expected, "base64");
      if (
        sigBuf.length === expBuf.length &&
        timingSafeEqual(sigBuf, expBuf)
      ) {
        return true;
      }
    } catch {
      continue;
    }
  }
  return false;
}

interface YocoWebhookPayload {
  type?: string;
  payload?: {
    amount?: number;
    currency?: string;
    metadata?: { app?: string; externalId?: string };
  };
}

export async function POST(request: Request) {
  const webhookSecret = process.env.YOCO_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const webhookId = request.headers.get("webhook-id") ?? "";
  const webhookTimestamp = request.headers.get("webhook-timestamp") ?? "";
  const webhookSignature = request.headers.get("webhook-signature") ?? "";

  if (!webhookId || !webhookTimestamp || !webhookSignature) {
    return NextResponse.json({ error: "Missing webhook headers" }, { status: 400 });
  }

  const ts = Number(webhookTimestamp) * 1000;
  if (Number.isNaN(ts) || Math.abs(Date.now() - ts) > REPLAY_WINDOW_MS) {
    return NextResponse.json({ error: "Stale webhook" }, { status: 400 });
  }

  const rawBody = await request.text();

  if (
    !verifySignature(
      rawBody,
      webhookId,
      webhookTimestamp,
      webhookSignature,
      webhookSecret,
    )
  ) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: YocoWebhookPayload;
  try {
    event = JSON.parse(rawBody) as YocoWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Only our own successes matter. A failed card can be retried on the same checkout.
  const { amount, currency, metadata } = event.payload ?? {};
  if (event.type !== "payment.succeeded" || metadata?.app !== "tabatumculo" || !metadata.externalId) {
    return NextResponse.json({ received: true, ignored: true });
  }

  const order = await getOrder(metadata.externalId);
  if (order && order.status !== "paid") {
    if (amount !== order.totalCents || currency !== "ZAR") {
      console.error("Yoco amount does not match the order", order.externalId);
    } else {
      order.status = "paid";
      order.processedWebhooks.push(webhookId);
      await saveOrder(order);
      await notifyOwner(`Tabat store: payment of R${order.totalCents / 100} received`, `tabat:${order.externalId}`);
    }
  }

  return NextResponse.json({ received: true });
}
