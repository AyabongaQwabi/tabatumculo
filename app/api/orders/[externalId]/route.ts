import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ externalId: string }> },
) {
  const { externalId } = await params;
  const order = await getOrder(externalId);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({
    externalId: order.externalId,
    status: order.status,
    items: order.items.map((i) => ({
      id: i.id,
      source: i.source,
      title: i.title,
      displayName: i.displayName,
    })),
    totalCents: order.totalCents,
    createdAt: order.createdAt,
  });
}
