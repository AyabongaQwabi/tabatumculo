import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getFulfillmentUrl } from "@/lib/fulfillment";
import { getOrder } from "@/lib/orders";

interface LocalFulfillment {
  file: string;
  dir: string;
  contentType: string;
}

const LOCAL_FILES: Record<string, LocalFulfillment> = {
  "full-tracks/ma-brrr-full.mp3": {
    file: "ma-brrr-full.mp3",
    dir: "private/full-tracks",
    contentType: "audio/mpeg",
  },
  "full-tracks/uzomitha-full.mp3": {
    file: "uzomitha-full.mp3",
    dir: "private/full-tracks",
    contentType: "audio/mpeg",
  },
  "books/room-27-do-not-disturb.pdf": {
    file: "Room-27-Do-Not-Disturb.pdf",
    dir: "private/books",
    contentType: "application/pdf",
  },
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

  const local = LOCAL_FILES[lineItem.fulfillmentPath];
  if (local) {
    try {
      const filePath = path.join(process.cwd(), local.dir, local.file);
      const buffer = await readFile(filePath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": local.contentType,
          "Content-Disposition": `attachment; filename="${local.file}"`,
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
