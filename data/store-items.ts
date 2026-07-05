export type StoreItemType = "book" | "merch";

export interface StoreItem {
  id: string;
  title: string;
  type: StoreItemType;
  priceCents: number;
  coverArt: string;
  description?: string;
  comingSoon?: boolean;
  /** Blob path for digital fulfillment — never exposed client-side until paid. */
  fullDownloadBlobPath?: string;
}

export const storeItems: StoreItem[] = [
  {
    id: "unopinky-streetwear",
    title: "UnoPinky Streetwear",
    type: "merch",
    priceCents: 0,
    coverArt: "/hero/ta-bat-hero.jpeg",
    description: "Neon-pink ekasi drip — dropping soon.",
    comingSoon: true,
  },
];

export function getStoreItemById(id: string): StoreItem | undefined {
  return storeItems.find((item) => item.id === id);
}

export function isStoreItemPurchasable(item: StoreItem): boolean {
  return !item.comingSoon && item.priceCents > 0;
}
