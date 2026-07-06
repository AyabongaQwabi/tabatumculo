"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { useCart } from "@/context/CartContext";
import { formatZar } from "@/lib/catalog";
import { releases, isReleasePurchasable } from "@/data/releases";
import { storeItems, isStoreItemPurchasable } from "@/data/store-items";

export function SpazaSection() {
  const { addItem } = useCart();

  const musicItems = releases.filter((r) => isReleasePurchasable(r));

  return (
    <section id="spaza" className="relative py-28 md:py-36">
      <div className="grain-overlay absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="03"
          label="Digital Store"
          title="The Spaza"
          description="Music, Room 27, and more — instant digital delivery. All sales final."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {musicItems.map((release) => (
            <article
              key={`spaza-${release.id}`}
              className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={release.coverArt}
                  alt={release.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl tracking-[0.06em] text-bone uppercase">
                  {release.title}
                </h3>
                <p className="mt-1 text-[10px] tracking-[0.25em] text-rose/60 uppercase">
                  {release.type}
                </p>
                <p className="mt-3 font-semibold text-neon-pink">
                  {formatZar(release.priceCents)}
                </p>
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
                  className="mt-5 w-full cursor-pointer rounded-full border border-neon-pink/50 py-2.5 text-sm font-semibold tracking-wide text-neon-pink transition-all duration-200 hover:bg-neon-pink hover:text-charcoal"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}

          {storeItems.map((item) => {
            const purchasable = isStoreItemPurchasable(item);

            return (
              <article
                key={item.id}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.coverArt}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="300px"
                  />
                  {item.comingSoon && (
                    <div className="absolute inset-0 flex items-center justify-center bg-charcoal/80 backdrop-blur-sm">
                      <span className="font-display text-lg tracking-[0.3em] text-neon-pink uppercase">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl tracking-[0.06em] text-bone uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[10px] tracking-[0.25em] text-rose/60 uppercase">
                    {item.type}
                  </p>
                  {item.description && (
                    <p className="mt-3 font-editorial text-sm leading-relaxed text-bone/70">
                      {item.description}
                    </p>
                  )}
                  {purchasable ? (
                    <>
                      <p className="mt-3 font-semibold text-neon-pink">
                        {formatZar(item.priceCents)}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: item.id,
                            source: "store",
                            title: item.title,
                            priceCents: item.priceCents,
                            coverArt: item.coverArt,
                          })
                        }
                        className="mt-5 w-full cursor-pointer rounded-full border border-neon-pink/50 py-2.5 text-sm font-semibold tracking-wide text-neon-pink transition-all duration-200 hover:bg-neon-pink hover:text-charcoal"
                      >
                        Add to Cart
                      </button>
                    </>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
