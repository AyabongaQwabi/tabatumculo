"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCart } from "@/context/CartContext";
import { formatZar } from "@/lib/catalog";

function CartContent() {
  const { items, openCart, totalCents } = useCart();
  const searchParams = useSearchParams();
  const paymentError = searchParams.get("error");

  return (
    <main className="mx-auto max-w-lg px-4 pt-32 pb-16">
      <h1 className="font-display text-4xl tracking-wide text-bone uppercase">
        Cart
      </h1>

      {paymentError === "payment_failed" && (
        <p className="mt-4 rounded-lg border border-rose/50 bg-rose/10 p-4 text-sm text-rose" role="alert">
          Payment failed or was cancelled. Your items are still here — try again when ready.
        </p>
      )}

      {items.length === 0 ? (
        <div className="mt-8 text-center">
          <p className="text-rose/70">Nothing in the cart yet.</p>
          <Link
            href="/#spaza"
            className="mt-4 inline-block cursor-pointer text-neon-pink hover:underline"
          >
            Browse The Spaza
          </Link>
        </div>
      ) : (
        <div className="mt-8">
          <p className="text-bone">
            {items.length} item{items.length !== 1 ? "s" : ""} ·{" "}
            <span className="font-semibold text-neon-pink">
              {formatZar(totalCents)}
            </span>
          </p>
          <button
            type="button"
            onClick={openCart}
            className="mt-4 cursor-pointer rounded-full bg-neon-pink px-6 py-3 text-sm font-semibold text-charcoal hover:bg-rose"
          >
            Open Cart &amp; Checkout
          </button>
        </div>
      )}

      <Link
        href="/"
        className="mt-8 inline-block cursor-pointer text-sm text-rose/70 hover:text-neon-pink"
      >
        ← Back to Ta Bat
      </Link>
    </main>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={<main className="pt-32 text-center text-bone">Loading...</main>}>
      <CartContent />
    </Suspense>
  );
}
