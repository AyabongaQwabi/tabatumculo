"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatZar } from "@/lib/catalog";

interface OrderResponse {
  externalId: string;
  status: "pending" | "paid" | "failed";
  items: Array<{ id: string; source: string; title: string; displayName: string }>;
  totalCents: number;
}

export default function OrderPage({
  params,
}: {
  params: Promise<{ externalId: string }>;
}) {
  const [externalId, setExternalId] = useState<string>("");
  const [order, setOrder] = useState<OrderResponse | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    void params.then((p) => setExternalId(p.externalId));
  }, [params]);

  useEffect(() => {
    if (!externalId) return;

    let active = true;

    async function fetchOrder() {
      const res = await fetch(`/api/orders/${externalId}`);
      if (!res.ok) {
        if (res.status === 404 && active) setNotFound(true);
        return null;
      }
      return (await res.json()) as OrderResponse;
    }

    async function poll() {
      const data = await fetchOrder();
      if (!active || !data) return;
      setOrder(data);
      if (data.status !== "pending") return;
      setTimeout(poll, 3000);
    }

    void poll();

    return () => {
      active = false;
    };
  }, [externalId]);

  if (notFound) {
    return (
      <main className="mx-auto max-w-lg px-4 pt-32 pb-16 text-center">
        <h1 className="font-display text-3xl text-bone uppercase">Order Not Found</h1>
        <Link href="/" className="mt-4 inline-block text-neon-pink hover:underline">
          Back home
        </Link>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-lg px-4 pt-32 pb-16 text-center">
        <div
          className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-neon-pink border-t-transparent"
          role="status"
          aria-label="Loading order"
        />
        <p className="mt-4 text-rose">Loading order...</p>
      </main>
    );
  }

  if (order.status === "pending") {
    return (
      <main className="mx-auto max-w-lg px-4 pt-32 pb-16 text-center">
        <div
          className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-neon-pink border-t-transparent"
          role="status"
          aria-label="Confirming payment"
        />
        <h1 className="mt-6 font-display text-3xl text-bone uppercase">
          Confirming Your Payment…
        </h1>
        <p className="mt-3 text-rose/80">
          Hang tight — we&apos;re waiting for Yoco to confirm. This usually takes a few seconds.
        </p>
        <p className="mt-2 text-xs text-bone/50">Order {order.externalId.slice(0, 8)}…</p>
      </main>
    );
  }

  if (order.status === "failed") {
    return (
      <main className="mx-auto max-w-lg px-4 pt-32 pb-16 text-center">
        <h1 className="font-display text-3xl text-rose uppercase">Payment Failed</h1>
        <p className="mt-3 text-bone/80">
          Something went wrong with this payment. No charge was completed.
        </p>
        <Link
          href="/cart"
          className="mt-6 inline-block cursor-pointer rounded-full bg-neon-pink px-6 py-3 text-sm font-semibold text-charcoal hover:bg-rose"
        >
          Return to Cart
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-lg px-4 pt-32 pb-16">
      <h1 className="font-display text-4xl tracking-wide text-bone uppercase">
        Order Confirmed
      </h1>
      <p className="mt-2 text-rose">
        Total paid: {formatZar(order.totalCents)}
      </p>

      <div className="mt-8 space-y-4">
        <h2 className="font-body text-sm tracking-wider text-neon-pink uppercase">
          Your Downloads
        </h2>
        <ul className="space-y-3">
          {order.items.map((item) => (
            <li
              key={`${item.source}-${item.id}`}
              className="flex items-center justify-between rounded-xl border border-burgundy/40 bg-burgundy-deep/30 p-4"
            >
              <span className="text-bone">{item.displayName}</span>
              <a
                href={`/api/download/${order.externalId}/${item.id}`}
                className="cursor-pointer rounded-full border border-neon-pink/60 px-4 py-1.5 text-sm font-semibold text-neon-pink transition-colors hover:bg-neon-pink hover:text-charcoal"
              >
                Download
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href="/#jukebox"
        className="mt-8 inline-block cursor-pointer text-sm text-rose/70 hover:text-neon-pink"
      >
        ← Back to The Jukebox
      </Link>
    </main>
  );
}
