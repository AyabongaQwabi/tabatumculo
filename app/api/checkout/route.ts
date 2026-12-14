import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { validateCart, type CartLineInput } from "@/lib/catalog";
import { saveOrder, type OrderRecord } from "@/lib/orders";
import { getSiteUrl } from "@/lib/site-url";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { items?: CartLineInput[] };
    const lines = body.items;

    if (!Array.isArray(lines) || lines.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const validated = validateCart(lines);
    if (!validated) {
      return NextResponse.json({ error: "Invalid cart items" }, { status: 400 });
    }

    const secretKey = process.env.YOCO_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        { error: "Payment gateway not configured" },
        { status: 503 },
      );
    }

    // Never take money in production that we could not record or confirm.
    const { YOCO_WEBHOOK_SECRET, KV_REST_API_URL, KV_REST_API_TOKEN, NODE_ENV } = process.env;
    if (NODE_ENV === "production" && !(YOCO_WEBHOOK_SECRET && KV_REST_API_URL && KV_REST_API_TOKEN)) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 503 });
    }

    const externalId = uuidv4();
    const siteUrl = getSiteUrl();

    const order: OrderRecord = {
      externalId,
      items: validated.items,
      status: "pending",
      createdAt: new Date().toISOString(),
      totalCents: validated.totalCents,
      processedWebhooks: [],
    };

    await saveOrder(order);

    const yocoResponse = await fetch("https://payments.yoco.com/api/checkouts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secretKey}`,
      },
      body: JSON.stringify({
        amount: validated.totalCents,
        currency: "ZAR",
        externalId,
        // The webhook gets only the metadata back. `app` separates us from other sites on the account.
        metadata: { app: "tabatumculo", externalId },
        successUrl: `${siteUrl}/order/${externalId}`,
        cancelUrl: `${siteUrl}/cart`,
        failureUrl: `${siteUrl}/cart?error=payment_failed`,
        lineItems: validated.items.map((item) => ({
          displayName: item.displayName,
          quantity: item.quantity,
          pricingDetails: { price: item.priceCents },
        })),
      }),
    });

    if (!yocoResponse.ok) {
      const errText = await yocoResponse.text();
      console.error("Yoco checkout error:", errText);
      return NextResponse.json(
        { error: "Failed to create checkout session" },
        { status: 502 },
      );
    }

    const yocoData = (await yocoResponse.json()) as { redirectUrl?: string };

    if (!yocoData.redirectUrl) {
      return NextResponse.json(
        { error: "No redirect URL from payment provider" },
        { status: 502 },
      );
    }

    return NextResponse.json({ redirectUrl: yocoData.redirectUrl, externalId });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
