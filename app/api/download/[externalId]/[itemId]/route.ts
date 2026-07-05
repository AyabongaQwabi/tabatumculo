import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getFulfillmentUrl } from "@/lib/fulfillment";
import { getOrder } from "@/lib/orders";

const LOCAL_FILES: Record<string, string> = {
  "full-tracks/ma-brrr-full.mp3": "ma-brrr-full.mp3",
  "full-tracks/uzomitha-full.mp3": "uzomitha-full.mp3",
};

export async function GET(
  _request: Request,
  {
    params,
  }: { params: Promise<{ externalId: string; itemId: string }> },
) {
  const { externalId, itemId } = await params;
  const order = await getOrder(externalId);

  if (!order || order.status !== "paid") {
    return NextResponse.json(
      { error: "Download not authorized" },
      { status: 403 },
    );
  }

  const lineItem = order.items.find((i) => i.id === itemId);
  if (!lineItem?.fulfillmentPath) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  const url = getFulfillmentUrl(lineItem.fulfillmentPath);

  if (url?.startsWith("http")) {
    return NextResponse.redirect(url);
  }

  const localFile = LOCAL_FILES[lineItem.fulfillmentPath];
  if (localFile) {
    try {
      const filePath = path.join(
        process.cwd(),
        "private/full-tracks",
        localFile,
      );
      const buffer = await readFile(filePath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "audio/mpeg",
          "Content-Disposition": `attachment; filename="${localFile}"`,
        },
      });
    } catch {
      return NextResponse.json(
        { error: "File not available" },
        { status: 503 },
      );
    }
  }

  return NextResponse.json(
    { error: "Fulfillment asset not configured" },
    { status: 503 },
  );
}
