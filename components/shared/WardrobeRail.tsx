"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { useUiStore } from "@/state/uiStore";
import { formatInr, cx } from "@/lib/format";
import { useDragScroll } from "@/lib/useDragScroll";
import type { CategoryConfig, Product } from "@/lib/types";

function HangerIcon() {
  return (
    <svg width="40" height="22" viewBox="0 0 40 22" className="mx-auto text-heritage-brown/70" aria-hidden>
      <circle cx="20" cy="4" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 6.5 L20 9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 20 L20 9 L38 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WardrobeRail({ config, products }: { config: CategoryConfig; products: Product[] }) {
  const [filter, setFilter] = useState("all");
  const openQuickView = useUiStore((s) => s.openQuickView);
  const [hovered, setHovered] = useState<string | null>(null);
  const { ref: railRef, dragHandlers } = useDragScroll<HTMLDivElement>();

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    for (const f of config.railFilters) {
      if (f.value === "all") continue;
      map[f.value] = products.filter((p) => p.subcategory === f.value || p.tags.includes(f.value)).length;
    }
    return map;
  }, [products, config.railFilters]);

  const filtered = filter === "all" ? products : products.filter((p) => p.subcategory === filter || p.tags.includes(filter));

  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="THE COLLECTION" title={config.railTitle} align="center" />
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {config.railFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cx(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                filter === f.value ? "border-maroon bg-maroon text-ivory" : "border-muted/30 text-charcoal hover:border-charcoal"
              )}
            >
              {f.label}
              <span
                className={cx(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px]",
                  filter === f.value ? "bg-ivory/25 text-ivory" : "bg-champagne/40 text-charcoal"
                )}
              >
                {counts[f.value] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <div className="relative mt-16 pb-6">
          <div className="absolute inset-x-6 top-6 hidden h-[3px] rounded-full bg-gradient-to-r from-muted/20 via-muted/60 to-muted/20 sm:block" />
          <span className="absolute left-4 top-[18px] hidden h-3 w-3 rounded-full bg-muted/60 sm:block" />
          <span className="absolute right-4 top-[18px] hidden h-3 w-3 rounded-full bg-muted/60 sm:block" />

          <div
            ref={railRef}
            {...dragHandlers}
            className="flex flex-wrap items-start justify-center gap-x-2 gap-y-10 overflow-x-auto px-2 pt-2 no-scrollbar sm:flex-nowrap sm:justify-start sm:gap-x-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => {
                const isHovered = hovered === product.id;
                return (
                  <motion.button
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    onMouseEnter={() => setHovered(product.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(product.id)}
                    onBlur={() => setHovered(null)}
                    onClick={() => openQuickView({ category: product.category, slug: product.slug })}
                    className="group w-28 shrink-0 text-center sm:w-32"
                  >
                    <HangerIcon />
                    <motion.div
                      animate={{ y: isHovered ? -10 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative -mt-1 aspect-[3/4.4] w-full"
                      style={{ filter: "drop-shadow(0 10px 10px rgba(28,27,25,0.15))" }}
                    >
                      <Image src={product.image} alt={product.name} fill sizes="140px" className="object-contain" />
                    </motion.div>
                    <p
                      className={cx(
                        "mt-2 truncate text-[11px] uppercase tracking-wide transition-colors",
                        isHovered ? "font-semibold text-charcoal" : "text-muted"
                      )}
                    >
                      {product.name}
                    </p>
                    <p className={cx("text-xs", isHovered ? "font-semibold text-maroon" : "text-muted")}>{formatInr(product.price)}</p>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 text-center text-xs text-muted sm:flex-row sm:justify-between sm:text-left">
          <span>Explore the collection · {filtered.length} pieces</span>
          <span>Studio imagery · demo catalogue</span>
        </div>
      </div>
    </section>
  );
}
