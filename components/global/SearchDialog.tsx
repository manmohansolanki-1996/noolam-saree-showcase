"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Search, X } from "lucide-react";
import { useUiStore } from "@/state/uiStore";
import { useSearchHistoryStore } from "@/state/searchStore";
import { getAllProducts } from "@/lib/catalog";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { formatInr } from "@/lib/format";
import type { Product } from "@/lib/types";

const ALL_PRODUCTS: Product[] = CATEGORY_KEYS.flatMap((key) => getAllProducts(key));

export function SearchDialog() {
  const open = useUiStore((s) => s.searchOpen);
  const close = useUiStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");
  const recent = useSearchHistoryStore((s) => s.recent);
  const pushTerm = useSearchHistoryStore((s) => s.pushTerm);

  // Clear the query when the dialog closes. Adjusting state directly during render (rather than
  // in an effect) avoids an extra render pass — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setQuery("");
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter((p) =>
      [p.name, p.collection, p.subcategory, p.category, ...p.tags].join(" ").toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-charcoal/60 px-4 pt-24 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-ivory shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-muted/15 px-5 py-4">
              <Search className="h-4 w-4 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.trim()) pushTerm(query);
                }}
                placeholder="Search sarees, sherwanis, festive wear…"
                className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-muted focus:outline-none"
              />
              <button aria-label="Close search" onClick={close} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-champagne/30">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-5">
              {!query && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Shop by category</p>
                  <div className="mt-2 flex gap-2">
                    {CATEGORY_KEYS.map((key) => (
                      <Link
                        key={key}
                        href={`/${key}`}
                        onClick={close}
                        className="rounded-full border border-muted/30 px-4 py-1.5 text-sm text-charcoal hover:border-maroon hover:text-maroon"
                      >
                        {CATEGORY_CONFIG[key].label}
                      </Link>
                    ))}
                  </div>

                  {recent.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Recent searches</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {recent.map((term) => (
                          <button
                            key={term}
                            onClick={() => setQuery(term)}
                            className="flex items-center gap-1.5 rounded-full bg-champagne/30 px-3 py-1.5 text-xs text-charcoal"
                          >
                            <Clock className="h-3 w-3" /> {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {query && results.length === 0 && (
                <p className="py-10 text-center text-sm text-muted">No results for “{query}”. Try Women, Men or Kids above.</p>
              )}

              {results.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/${product.category}/product/${product.slug}`}
                        onClick={() => {
                          pushTerm(query);
                          close();
                        }}
                        className="flex items-center gap-3 rounded-xl p-2 hover:bg-champagne/20"
                      >
                        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-md bg-champagne/30">
                          {product.image && <Image src={product.image} alt={product.name} fill className="object-cover" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-charcoal">{product.name}</p>
                          <p className="text-xs capitalize text-muted">
                            {product.category} · {product.subcategory}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-charcoal">{formatInr(product.price)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
