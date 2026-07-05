import { SECTIONS, TaBatWordmark, FacebookIcon } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-bone/5 bg-charcoal py-16">
      <div className="neon-line mb-12 w-full opacity-30" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <TaBatWordmark />
            <p className="mt-4 max-w-xs font-editorial text-sm leading-relaxed text-bone/50">
              The Ekasi Intellectual — Kwaito roots, Xhosa Trap future.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="cursor-pointer text-[11px] tracking-[0.2em] text-bone/50 uppercase transition-colors duration-200 hover:text-neon-pink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="cursor-pointer text-bone/40 transition-colors duration-200 hover:text-neon-pink"
          >
            <FacebookIcon />
          </a>
        </div>

        <div className="mt-12 border-t border-bone/5 pt-8 text-center">
          <p className="text-[11px] tracking-wider text-bone/35">
            &copy; {year} Ta Bat. All rights reserved.
          </p>
          <p className="mt-1.5 text-[11px] text-bone/25">
            Digital delivery is instant; all sales are final.
          </p>
        </div>
      </div>
    </footer>
  );
}
