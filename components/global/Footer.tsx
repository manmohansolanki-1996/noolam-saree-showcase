"use client";

import Link from "next/link";
import { useState } from "react";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V12H8v3h2.5v6H13v-6h2.4l.6-3H13V9.6c0-.33.27-.6.6-.6H14z" />
    </svg>
  );
}

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Women", href: "/women" },
      { label: "Men", href: "/men" },
      { label: "Kids", href: "/kids" },
      { label: "New Arrivals", href: "/new-arrivals" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Visit the Store", href: "/our-story#visit" },
      { label: "Contact", href: "/our-story#visit" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Shipping", href: "/policies#shipping" },
      { label: "Returns & Exchanges", href: "/policies#returns" },
      { label: "Privacy Policy", href: "/policies#privacy" },
      { label: "Terms", href: "/policies#terms" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="border-t border-muted/15 bg-walnut text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl">NOOLAM</p>
            <p className="mt-3 max-w-xs text-sm text-champagne/80">
              Heritage, woven for every generation — considered Indian occasionwear for women, men and little ones.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubmitted(true);
              }}
              className="mt-6 max-w-xs"
            >
              <label htmlFor="newsletter" className="text-xs uppercase tracking-wide text-champagne/70">
                Join the NOOLAM list
              </label>
              <div className="mt-2 flex overflow-hidden rounded-full border border-ivory/20 bg-ivory/5">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
                />
                <button type="submit" className="shrink-0 bg-gold px-4 text-sm font-semibold text-charcoal">
                  Join
                </button>
              </div>
              <p className="mt-2 text-xs text-champagne/60" role="status">
                {submitted
                  ? "Thank you — you're on the list."
                  : "Occasional notes on new collections. No spam, unsubscribe anytime."}
              </p>
            </form>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-champagne/70">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-ivory/85 hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-champagne/60">© 2026 NOOLAM. Demo catalogue for showcase purposes.</p>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 hover:bg-ivory/20">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 hover:bg-ivory/20">
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
