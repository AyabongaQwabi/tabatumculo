"use client";

import Image from "next/image";
import { AudioPlayer } from "@/components/AudioPlayer";
import { SectionHeader } from "@/components/SectionHeader";
import { useCart } from "@/context/CartContext";
import { formatZar } from "@/lib/catalog";
import { releases, isReleasePurchasable } from "@/data/releases";

export function JukeboxSection() {
  const { addItem } = useCart();

  return (
    <section id="jukebox" className="relative py-28 md:py-36">
      <div
        className="ambient-orb -left-48 top-1/4 h-96 w-96 bg-burgundy/20"
        aria-hidden
      />
      <div className="grain-overlay absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="01"
          label="Discography"
          title="The Jukebox"
          description="Preview the heat. Own the full track or project — instant digital delivery."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {releases.map((release) => {
            const purchasable = isReleasePurchasable(release);

            return (
              <article
                key={release.id}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={release.coverArt}
                    alt={`${release.title} cover art`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60" />
                  {release.comingSoon && (
                    <div className="absolute inset-0 flex items-center justify-center bg-charcoal/75 backdrop-blur-sm">
                      <span className="font-display text-2xl tracking-[0.3em] text-neon-pink uppercase">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl tracking-[0.06em] text-bone uppercase">
                        {release.title}
                      </h3>
                      <p className="mt-1 text-[10px] tracking-[0.25em] text-rose/60 uppercase">
                        {release.type} · {release.releaseDate}
                      </p>
                    </div>
                    {purchasable && (
                      <span className="shrink-0 rounded-full border border-neon-pink/30 bg-neon-pink/10 px-3 py-1 font-body text-xs font-semibold text-neon-pink">
                        {formatZar(release.priceCents)}
                      </span>
                    )}
                  </div>

                  {release.description && (
                    <p className="mb-5 font-editorial text-sm leading-relaxed text-bone/70">
                      {release.description}
                    </p>
                  )}

                  {release.previewAudioUrl && (
                    <div className="mb-5">
                      <AudioPlayer
                        src={release.previewAudioUrl}
                        title={release.title}
                        compact
                      />
                    </div>
                  )}

                  <div className="mt-auto">
                    {purchasable && (
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: release.id,
                            source: "release",
                            title: release.title,
                            priceCents: release.priceCents,
                            coverArt: release.coverArt,
                          })
                        }
                        className="w-full cursor-pointer rounded-full bg-neon-pink py-2.5 text-sm font-semibold tracking-wide text-charcoal transition-all duration-200 hover:bg-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-pink"
                      >
                        {release.type === "project" ? "Buy Project" : "Buy Track"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
