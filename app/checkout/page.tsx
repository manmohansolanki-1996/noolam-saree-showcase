"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/state/cartStore";
import { formatInr } from "@/lib/format";

export default function CheckoutPage() {
  const lines = useCartStore((s) => s.lines);
  const subtotal = useCartStore((s) => s.subtotal());
  const clear = useCartStore((s) => s.clear);
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-5xl">✓</p>
        <h1 className="mt-4 font-display text-3xl text-charcoal">Thank you, {form.name || "friend"}.</h1>
        <p className="mt-3 text-sm text-muted">
          This is a demo checkout — no payment was processed and nothing was charged. A real order confirmation would arrive by email.
        </p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory hover:bg-wine">
          Continue exploring NOOLAM
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-charcoal">Your bag is empty</h1>
        <p className="mt-3 text-sm text-muted">Add a piece from Women, Men or Kids before checking out.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory">
          Back to shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl text-charcoal">Checkout</h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        Demo checkout — this form does not process real payments. Shipping and tax would be calculated here by a live
        checkout provider.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPlaced(true);
            clear();
          }}
          className="flex flex-col gap-4"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Contact & shipping</p>
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-muted/30 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-lg border border-muted/30 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
          />
          <input
            required
            type="tel"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="rounded-lg border border-muted/30 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
          />
          <textarea
            required
            placeholder="Shipping address"
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="rounded-lg border border-muted/30 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
          />
          <button type="submit" className="mt-2 rounded-full bg-maroon py-3 text-sm font-semibold text-ivory hover:bg-wine">
            Place demo order
          </button>
        </form>

        <div className="h-fit rounded-2xl bg-champagne/15 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Order summary</p>
          <ul className="mt-4 flex flex-col gap-3">
            {lines.map((line) => (
              <li key={line.id} className="flex items-center gap-3">
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-md bg-ivory">
                  {line.product.image && <Image src={line.product.image} alt={line.product.name} fill className="object-cover" />}
                </div>
                <div className="flex-1 text-sm">
                  <p className="text-charcoal">{line.product.name}</p>
                  <p className="text-xs text-muted">Qty {line.quantity}{line.size ? ` · Size ${line.size}` : ""}</p>
                </div>
                <p className="text-sm font-medium text-charcoal">{formatInr((line.product.salePrice ?? line.product.price) * line.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-muted/20 pt-4 text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="font-semibold text-charcoal">{formatInr(subtotal)}</span>
          </div>
          <p className="mt-1 text-xs text-muted">Shipping and taxes calculated at the next step by your checkout provider.</p>
        </div>
      </div>
    </div>
  );
}
