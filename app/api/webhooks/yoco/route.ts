import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import {
  claimWebhookEvent,
  getOrder,
  markOrderStatus,
  saveOrder,
} from "@/lib/orders";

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
    metadata?: { externalId?: string };
    externalId?: string;
  };
  data?: {
    metadata?: { externalId?: string };
    externalId?: string;
  };
}

function extractExternalId(payload: YocoWebhookPayload): string | null {
  return (
    payload.payload?.externalId ??
    payload.payload?.metadata?.externalId ??
    payload.data?.externalId ??
    payload.data?.metadata?.externalId ??
    null
  );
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

  const isNew = await claimWebhookEvent(webhookId);
  if (!isNew) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  let payload: YocoWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as YocoWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const eventType = payload.type ?? "";
  const externalId = extractExternalId(payload);

  if (externalId) {
    if (eventType === "payment.succeeded") {
      const order = await getOrder(externalId);
      if (order && order.status !== "paid") {
        order.status = "paid";
        order.processedWebhooks.push(webhookId);
        await saveOrder(order);
      }
    } else if (eventType === "payment.failed") {
      await markOrderStatus(externalId, "failed");
    }
  }

  return NextResponse.json({ received: true });
}
