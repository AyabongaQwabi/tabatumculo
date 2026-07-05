"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { SECTIONS, TaBatWordmark } from "@/components/icons";

export function Nav() {
  const { itemCount, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-5 left-5 right-5 z-50 mx-auto max-w-7xl transition-all duration-500 ${
        scrolled ? "top-3" : ""
      }`}
    >
      <nav
        className={`flex items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 md:px-8 ${
          scrolled
            ? "glass-panel border-rose/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            : "border-bone/5 bg-charcoal/40 backdrop-blur-md"
        }`}
        aria-label="Main navigation"
      >
        <a
          href="#stoep"
          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-pink"
        >
          <TaBatWordmark />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="cursor-pointer text-[11px] font-medium tracking-[0.2em] text-bone/65 uppercase transition-colors duration-200 hover:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-pink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleCart}
            aria-label={`Open cart, ${itemCount} items`}
            className="relative cursor-pointer rounded-full p-2.5 text-bone/80 transition-all duration-200 hover:bg-neon-pink/10 hover:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-pink"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-pink text-[10px] font-bold text-charcoal">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="cursor-pointer rounded-full p-2.5 text-bone md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="mt-2 rounded-2xl border border-burgundy/30 bg-charcoal/95 p-4 backdrop-blur-xl md:hidden">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setMenuOpen(false)}
                className="block cursor-pointer py-3 text-sm tracking-wider text-bone/80 uppercase hover:text-neon-pink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
