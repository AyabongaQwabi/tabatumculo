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
    id: "room-27-book",
    title: "Room 27: Do Not Disturb",
    type: "book",
    priceCents: 19900,
    coverArt: "/book-cover.png",
    description:
      "Ekasi Chronicles in print — gritty township storytelling from the stoep to the page.",
    fullDownloadBlobPath: "books/room-27-do-not-disturb.pdf",
  },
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
