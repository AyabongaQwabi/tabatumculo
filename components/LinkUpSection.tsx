"use client";

import { useState, type FormEvent } from "react";
import { FacebookIcon } from "@/components/icons";
import { SectionHeader } from "@/components/SectionHeader";

const SUBJECTS = [
  "Gig Booking",
  "Feature Request",
  "Media / Press",
  "Collaboration",
  "Other",
] as const;

export function LinkUpSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="link-up" className="relative py-28 md:py-36">
      <div className="absolute inset-0 cinematic-gradient opacity-50" aria-hidden />
      <div className="grain-overlay absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              index="04"
              label="Contact & Bookings"
              title="The Link Up"
              description="Gigs, features, media — holla. Ta Bat reads every message."
            />

            <div className="flex flex-wrap gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-neon-pink px-6 py-3 text-sm font-semibold tracking-wide text-charcoal transition-all duration-200 hover:bg-bone hover:shadow-[0_0_24px_rgba(255,46,136,0.3)]"
              >
                <FacebookIcon className="h-4 w-4" />
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-full border border-bone/15 px-6 py-3 text-sm tracking-wide text-bone/70 transition-colors duration-200 hover:border-neon-pink/40 hover:text-neon-pink"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/27603116777"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-full border border-bone/15 px-6 py-3 text-sm tracking-wide text-bone/70 transition-colors duration-200 hover:border-neon-pink/40 hover:text-neon-pink"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel space-y-5 rounded-2xl p-7 md:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-[11px] tracking-[0.2em] text-rose/80 uppercase">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-bone/10 bg-charcoal/50 px-4 py-3 text-bone placeholder:text-bone/30 transition-colors focus:border-neon-pink/50 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-[11px] tracking-[0.2em] text-rose/80 uppercase">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-bone/10 bg-charcoal/50 px-4 py-3 text-bone placeholder:text-bone/30 transition-colors focus:border-neon-pink/50 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="mb-2 block text-[11px] tracking-[0.2em] text-rose/80 uppercase">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                required
                className="w-full cursor-pointer rounded-xl border border-bone/10 bg-charcoal/50 px-4 py-3 text-bone transition-colors focus:border-neon-pink/50 focus:outline-none"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-[11px] tracking-[0.2em] text-rose/80 uppercase">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full resize-y rounded-xl border border-bone/10 bg-charcoal/50 px-4 py-3 text-bone placeholder:text-bone/30 transition-colors focus:border-neon-pink/50 focus:outline-none"
                placeholder="Tell Ta Bat what's good..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full cursor-pointer rounded-full bg-neon-pink py-3.5 text-sm font-semibold tracking-wide text-charcoal transition-all duration-200 hover:bg-bone disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" && (
              <p className="text-center text-sm text-neon-pink" role="status">
                Message sent. Ta Bat will link up soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-rose" role="alert">
                Something went wrong. Email{" "}
                <a href="mailto:tabat@example.com" className="underline">
                  tabat@example.com
                </a>{" "}
                directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
