"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatZar } from "@/lib/catalog";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, totalCents, clearCart } =
    useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleCheckout() {
    setCheckingOut(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            source: i.source,
            quantity: i.quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        redirectUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.redirectUrl) {
        throw new Error(data.error ?? "Checkout failed");
      }

      clearCart();
      window.location.href = data.redirectUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setCheckingOut(false);
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-charcoal/80 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-burgundy/40 bg-charcoal shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-burgundy/30 p-4">
          <h2 className="font-display text-2xl tracking-wide text-bone uppercase">
            Your Cart
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="cursor-pointer rounded-lg p-2 text-bone/70 transition-colors hover:text-neon-pink"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-center text-rose/70">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.source}-${item.id}`}
                  className="flex gap-3 rounded-xl border border-burgundy/30 p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.coverArt}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-bone">{item.title}</p>
                    <p className="text-sm text-neon-pink">
                      {formatZar(item.priceCents)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.source)}
                    aria-label={`Remove ${item.title}`}
                    className="cursor-pointer self-start text-rose/60 hover:text-neon-pink"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-burgundy/30 p-4">
            <div className="mb-2 flex justify-between text-bone">
              <span>Total</span>
              <span className="font-semibold text-neon-pink">
                {formatZar(totalCents)}
              </span>
            </div>
            <p className="mb-4 text-xs text-bone/50">
              Digital delivery is instant. All sales are final. Payments secured by Yoco.
            </p>
            {error && (
              <p className="mb-3 text-sm text-rose" role="alert">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkingOut}
              className="w-full cursor-pointer rounded-full bg-neon-pink py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-rose disabled:opacity-60"
            >
              {checkingOut ? "Redirecting to Yoco..." : "Checkout with Yoco"}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
