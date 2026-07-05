export type ReleaseType = "single" | "project";

export interface Release {
  id: string;
  title: string;
  type: ReleaseType;
  priceCents: number;
  coverArt: string;
  previewAudioUrl: string;
  fullAudioBlobPath: string;
  releaseDate: string;
  description?: string;
  comingSoon?: boolean;
}

/** Local dev paths — replace with Vercel Blob URLs after upload in production. */
export const releases: Release[] = [
  {
    id: "ma-brrr",
    title: "Ma Brrr",
    type: "single",
    priceCents: 2500,
    coverArt: "/covers/uzomitha.png",
    previewAudioUrl: "/previews/ma-brrr-preview.mp3",
    fullAudioBlobPath: "full-tracks/ma-brrr-full.mp3",
    releaseDate: "2026-03-15",
    description:
      "Cold stoep nights, warm basslines — township truth in every bar.",
  },
  {
    id: "uzomitha",
    title: "UZOMITHA",
    type: "single",
    priceCents: 2500,
    coverArt: "/covers/ma-brrr.png",
    previewAudioUrl: "/previews/uzomitha-preview.mp3",
    fullAudioBlobPath: "full-tracks/uzomitha-full.mp3",
    releaseDate: "2026-04-01",
    description:
      "Future trap energy — isiXhosa syllables cutting through the dark.",
  },
  {
    id: "ungalilubunenyembezi",
    title: "UngaLilubunenyembezi",
    type: "project",
    priceCents: 9900,
    coverArt: "/covers/uzomitha.png",
    previewAudioUrl: "",
    fullAudioBlobPath: "",
    releaseDate: "TBA",
    description:
      "Upcoming mixtape — mark as 'Coming Soon' if unreleased, don't sell it before it exists.",
    comingSoon: true,
  },
];

export function getReleaseById(id: string): Release | undefined {
  return releases.find((r) => r.id === id);
}

export function isReleasePurchasable(release: Release): boolean {
  return !release.comingSoon && release.releaseDate !== "TBA";
}
