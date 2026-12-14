import {
  getReleaseById,
  isReleasePurchasable,
  type Release,
} from "@/data/releases";
import {
  getStoreItemById,
  isStoreItemPurchasable,
  type StoreItem,
} from "@/data/store-items";

export type CatalogSource = "release" | "store";

export interface CartLineInput {
  id: string;
  source: CatalogSource;
  quantity: number;
}

export interface ValidatedLineItem {
  id: string;
  source: CatalogSource;
  title: string;
  quantity: number;
  priceCents: number;
  displayName: string;
  fulfillmentPath?: string;
}

export interface ValidatedCart {
  items: ValidatedLineItem[];
  totalCents: number;
}

export function validateCart(lines: CartLineInput[]): ValidatedCart | null {
  const items: ValidatedLineItem[] = [];

  for (const line of lines) {
    if (!line.id || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 10) return null;

    if (line.source === "release") {
      const release = getReleaseById(line.id);
      if (!release || !isReleasePurchasable(release)) return null;
      items.push(releaseToLineItem(release, line.quantity));
    } else if (line.source === "store") {
      const storeItem = getStoreItemById(line.id);
      if (!storeItem || !isStoreItemPurchasable(storeItem)) return null;
      items.push(storeItemToLineItem(storeItem, line.quantity));
    } else {
      return null;
    }
  }

  if (items.length === 0) return null;

  const totalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );

  return { items, totalCents };
}

function releaseToLineItem(
  release: Release,
  quantity: number,
): ValidatedLineItem {
  return {
    id: release.id,
    source: "release",
    title: release.title,
    quantity,
    priceCents: release.priceCents,
    displayName:
      release.type === "project"
        ? `${release.title} (Project)`
        : `${release.title} (Track)`,
    fulfillmentPath: release.fullAudioBlobPath || undefined,
  };
}

function storeItemToLineItem(
  item: StoreItem,
  quantity: number,
): ValidatedLineItem {
  return {
    id: item.id,
    source: "store",
    title: item.title,
    quantity,
    priceCents: item.priceCents,
    displayName: item.title,
    fulfillmentPath: item.fullDownloadBlobPath,
  };
}

export function formatZar(cents: number): string {
  return `R${(cents / 100).toFixed(2).replace(/\.00$/, "")}`;
}
