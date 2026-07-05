import { chronicles } from "@/data/chronicles";
import { SectionHeader } from "@/components/SectionHeader";

export function Room27Section() {
  return (
    <section
      id="room-27"
      className="relative overflow-hidden border-y border-burgundy/20 py-28 md:py-36"
    >
      <div className="absolute inset-0 cinematic-gradient" aria-hidden />
      <div
        className="ambient-orb top-0 right-0 h-[500px] w-[500px] bg-neon-pink/5"
        aria-hidden
      />
      <div className="grain-overlay absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeader
          index="02"
          label="Ekasi Chronicles"
          title="Room 27"
          description="Where the stoep cypher meets the written word — isiXhosa, Tsotsitaal, and sharp English in the same breath."
          align="center"
        />

        <div className="space-y-20">
          {chronicles.map((block, index) => (
            <article key={block.id} className="relative">
              {index > 0 && (
                <div className="neon-line mb-12 w-full opacity-40" aria-hidden />
              )}
              <h3 className="font-display text-2xl tracking-[0.08em] text-neon-pink uppercase md:text-3xl">
                {block.title}
              </h3>
              <div className="mt-6 space-y-5 border-l border-neon-pink/20 pl-6 font-editorial text-base leading-[1.85] text-bone/85 md:text-lg md:pl-8">
                {block.body.split("\n\n").map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
