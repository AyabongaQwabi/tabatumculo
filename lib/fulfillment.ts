/**
 * Server-only fulfillment map. Blob paths from catalog resolve here —
 * never expose these URLs to the client except via paid download routes.
 *
 * Set BLOB_* env vars to Vercel Blob URLs after upload for production.
 */
const FULFILLMENT_URLS: Record<string, string | null> = {
  "full-tracks/ma-brrr-full.mp3": process.env.BLOB_MA_BRRR_URL ?? null,
  "full-tracks/uzomitha-full.mp3": process.env.BLOB_UZOMITHA_URL ?? null,
  "books/room-27-do-not-disturb.pdf": process.env.BLOB_ROOM_27_URL ?? null,
};

export function getFulfillmentUrl(blobPath: string): string | null {
  return FULFILLMENT_URLS[blobPath] ?? null;
}
