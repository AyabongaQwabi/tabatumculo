import Image from "next/image";
import { AudioPlayer } from "@/components/AudioPlayer";
import { releases } from "@/data/releases";

const heroRelease = releases.find((r) => r.id === "ma-brrr")!;

const MARQUEE_ITEMS = [
  "Ma Brrr",
  "UZOMITHA",
  "Kwaito",
  "Xhosa Trap",
  "Ekasi Intellectual",
  "Room 27",
  "The Stoep",
  "The Jukebox",
];

export function HeroSection() {
  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="stoep"
      className="relative min-h-[100svh] overflow-hidden bg-charcoal pt-24 lg:pt-28"
    >
      {/* Ambient layers — no photo background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_50%,rgba(92,16,41,0.35),transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_20%,rgba(255,46,136,0.07),transparent_55%)]"
        aria-hidden
      />
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden />

      {/* Giant background type — editorial, not template */}
      <p
        className="pointer-events-none absolute -left-[0.15em] top-1/2 hidden -translate-y-1/2 font-display text-[clamp(8rem,22vw,18rem)] leading-none tracking-[0.08em] text-bone/[0.03] uppercase select-none lg:block"
        aria-hidden
      >
        TB
      </p>

      <div className="relative mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl grid-cols-1 items-end gap-8 px-5 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,46%)] lg:items-center lg:gap-6 lg:px-8 lg:pb-16">
        {/* Left — story & sound */}
        <div className="relative z-10 order-2 lg:order-1 lg:py-12">
          <div className="animate-fade-up mb-5 flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-neon-pink shadow-[0_0_12px_#ff2e88]" />
            <p className="font-body text-[10px] font-medium tracking-[0.45em] text-rose uppercase">
              The Ekasi Intellectual
            </p>
          </div>

          <h1 className="animate-fade-up-delay-1">
            <span className="block font-display text-[clamp(4rem,11vw,7.5rem)] leading-[0.9] tracking-[0.07em] text-bone uppercase">
              Ta
            </span>
            <span className="block font-display text-[clamp(4rem,11vw,7.5rem)] leading-[0.9] tracking-[0.07em] text-neon-pink uppercase">
              Bat
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-sm font-editorial text-lg leading-[1.7] text-bone/85 md:text-xl">
            Kwaito roots. Xhosa Trap futures.
            <span className="block mt-2 not-italic text-sm tracking-wide text-rose/80">
              Stories straight from the stoep.
            </span>
          </p>

          {/* Mixtape-style now playing strip */}
          <div className="animate-fade-up-delay-3 mt-8 max-w-md">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="font-body text-[9px] tracking-[0.35em] text-neon-pink uppercase">
                Now Spinning
              </span>
              <span className="font-body text-[9px] tracking-[0.2em] text-bone/35 uppercase">
                Side A · Preview
              </span>
            </div>
            <div className="rounded-xl border border-neon-pink/25 bg-burgundy-deep/40 p-1 shadow-[inset_0_1px_0_rgba(245,237,239,0.06),0_0_40px_rgba(255,46,136,0.08)]">
              <AudioPlayer
                src={heroRelease.previewAudioUrl}
                title={heroRelease.title}
              />
            </div>
          </div>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#jukebox"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-none border-l-2 border-neon-pink bg-neon-pink px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-charcoal uppercase transition-all duration-300 hover:bg-bone"
            >
              The Jukebox
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#room-27"
              className="cursor-pointer font-body text-xs tracking-[0.2em] text-bone/50 uppercase transition-colors hover:text-rose"
            >
              Ekasi Chronicles
            </a>
          </div>
        </div>

        {/* Right — full artist portrait, never cropped as bg */}
        <div className="relative order-1 flex min-h-[52vh] items-end justify-center lg:order-2 lg:min-h-[calc(100svh-8rem)] lg:items-end lg:justify-end">
          {/* Decorative vinyl ring */}
          <div
            className="hero-ring-spin pointer-events-none absolute left-1/2 top-[42%] h-[min(88vw,420px)] w-[min(88vw,420px)] rounded-full border border-dashed border-neon-pink/20 lg:left-[55%] lg:top-[48%] lg:h-[520px] lg:w-[520px]"
            aria-hidden
          />

          {/* Vertical accent type */}
          <p
            className="pointer-events-none absolute right-0 top-8 hidden origin-right font-display text-6xl tracking-[0.3em] text-neon-pink/15 uppercase [writing-mode:vertical-rl] lg:block"
            aria-hidden
          >
            Trap
          </p>

          <div className="hero-float relative w-full max-w-[min(100%,420px)] lg:max-w-none">
            {/* Offset frame — poster paste-up energy */}
            <div
              className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full border-2 border-neon-pink/50 lg:-bottom-4 lg:-left-4"
              aria-hidden
            />

            <div className="hero-portrait-frame hero-spotlight relative overflow-hidden bg-burgundy-deep/30">
              <Image
                src="/hero/ta-bat-portrait.jpeg"
                alt="Ta Bat — artist portrait"
                width={900}
                height={1200}
                priority
                className="h-auto w-full object-contain object-bottom"
                sizes="(max-width: 1024px) 90vw, 46vw"
              />
              {/* Bottom fade into page — blends portrait into dark */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent lg:h-32"
                aria-hidden
              />
            </div>

            {/* Floating label — street poster tag */}
            <div className="absolute -right-1 top-6 rotate-3 border border-bone/20 bg-charcoal/90 px-3 py-1.5 shadow-lg backdrop-blur-sm lg:-right-6 lg:top-10">
              <p className="font-display text-lg tracking-[0.25em] text-neon-pink uppercase">
                Live
              </p>
              <p className="font-body text-[8px] tracking-[0.3em] text-bone/50 uppercase">
                From the soil
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom ticker — ekasi radio energy */}
      <div className="relative border-t border-bone/5 bg-burgundy-deep/20 py-3">
        <div className="overflow-hidden">
          <div className="hero-marquee-track flex w-max gap-12 whitespace-nowrap">
            {marquee.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-12 font-display text-sm tracking-[0.35em] text-bone/25 uppercase"
              >
                {item}
                <span className="text-neon-pink/60">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
