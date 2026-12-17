"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { MagneticButton } from "./MagneticButton";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { useUiStore } from "@/state/uiStore";
import { formatInr, cx } from "@/lib/format";
import type { CategoryConfig, Look } from "@/lib/types";

const CARD_W = 220;
const SPACING = 236;

export function StylingStudio({ config, looks }: { config: CategoryConfig; looks: Look[] }) {
  const [active, setActive] = useState(0);
  const addToCart = useCartStore((s) => s.add);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const inWishlist = useWishlistStore((s) => s.has);
  const openQuickView = useUiStore((s) => s.openQuickView);

  const look = looks[active];
  const total = useMemo(() => look.items.reduce((sum, it) => sum + it.product.price, 0), [look]);

  function go(delta: number) {
    setActive((i) => Math.min(looks.length - 1, Math.max(0, i + delta)));
  }

  return (
    <section className="bg-champagne/15 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="THE STYLING STUDIO" title={config.studioTitle} support="Drag, click the arrows, or use your keyboard to browse every look." />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div
            className="relative flex h-[480px] items-center justify-center overflow-hidden rounded-2xl bg-ivory outline-none"
            tabIndex={0}
            role="region"
            aria-label={`${config.studioTitle} carousel`}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
          >
            <motion.div
              className="flex cursor-grab items-center active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              animate={{ x: -active * SPACING }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              {looks.map((l, i) => {
                const distance = Math.abs(i - active);
                return (
                  <button
                    key={l.slug}
                    onClick={() => setActive(i)}
                    style={{ width: CARD_W }}
                    className="relative mx-2 shrink-0 select-none"
                  >
                    <motion.div
                      animate={{
                        scale: distance === 0 ? 1 : 0.85 - Math.min(distance, 2) * 0.08,
                        opacity: distance === 0 ? 1 : Math.max(0.35, 1 - distance * 0.35),
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative aspect-[3/4.3]"
                      style={{ filter: "drop-shadow(0 18px 16px rgba(28,27,25,0.18))" }}
                    >
                      <Image src={l.image} alt={l.title} fill sizes="240px" draggable={false} className="object-contain" />
                    </motion.div>
                  </button>
                );
              })}
            </motion.div>

            <button
              aria-label="Previous look"
              onClick={() => go(-1)}
              disabled={active === 0}
              className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory shadow disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next look"
              onClick={() => go(1)}
              disabled={active === looks.length - 1}
              className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory shadow disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-charcoal/70 px-4 py-1.5 text-xs text-ivory">
              {active + 1} of {looks.length} · {look.title} <span className="text-ivory/60"> · Scroll or drag</span>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-ivory p-6 shadow-sm">
            <h3 className="font-display text-xl text-charcoal">{config.studioPanelTitle}</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {look.items.map((item) => (
                <li key={item.product.id} className="flex items-center gap-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-champagne/40">
                    {item.product.image ? (
                      <Image src={item.product.image} alt={item.label} fill className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[10px] text-muted">{item.label.slice(0, 2)}</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-charcoal">{item.label}</p>
                    <p className="text-xs text-muted">{formatInr(item.product.price)}</p>
                  </div>
                  <button
                    aria-label={`Wishlist ${item.label}`}
                    onClick={() => toggleWishlist(item.product)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-muted/25 hover:border-maroon"
                  >
                    <Heart className={cx("h-3.5 w-3.5", inWishlist(item.product.id) && "fill-maroon text-maroon")} />
                  </button>
                  <button
                    aria-label={`Add ${item.label} to bag`}
                    onClick={() => addToCart(item.product)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-ivory hover:bg-maroon"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-muted/15 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Look total</span>
                <span className="font-semibold text-charcoal">{formatInr(total)}</span>
              </div>
              <MagneticButton as="div" strength={0.12} className="mt-4 block">
                <button
                  onClick={() => look.items.forEach((it) => addToCart(it.product))}
                  className="w-full rounded-full bg-maroon py-3 text-sm font-semibold text-ivory hover:bg-wine"
                >
                  Add full look to bag
                </button>
              </MagneticButton>
              <button
                onClick={() => openQuickView({ category: config.key, slug: look.items[0].product.slug })}
                className="mt-2 w-full py-2 text-center text-xs font-medium uppercase tracking-wide text-muted hover:text-charcoal"
              >
                View piece details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
