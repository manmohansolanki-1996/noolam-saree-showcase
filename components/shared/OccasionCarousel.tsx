"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { formatInr, cx } from "@/lib/format";
import type { CategoryConfig, Product } from "@/lib/types";

export function OccasionCarousel({ config, products }: { config: CategoryConfig; products: Product[] }) {
  const [active, setActive] = useState(Math.floor(products.length / 2));
  const addToCart = useCartStore((s) => s.add);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const inWishlist = useWishlistStore((s) => s.has);

  function go(delta: number) {
    setActive((i) => Math.min(products.length - 1, Math.max(0, i + delta)));
  }

  return (
    <section className="bg-heritage-brown px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading tone="light" eyebrow="THE OCCASION EDIT" title={config.occasionTitle} support={config.occasionSupport} />
        </ScrollReveal>

        <div className="relative mt-16 flex h-[460px] items-center justify-center" style={{ perspective: 1400 }}>
          {products.map((product, i) => {
            const distance = i - active;
            const isActive = distance === 0;
            return (
              <motion.div
                key={product.id}
                animate={{
                  x: distance * 180,
                  rotate: distance * 6,
                  scale: isActive ? 1 : 0.82,
                  opacity: Math.abs(distance) > 2 ? 0 : isActive ? 1 : 0.6,
                  zIndex: 10 - Math.abs(distance),
                }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="absolute w-48 sm:w-56"
              >
                <div
                  className={cx(
                    "relative aspect-[3/4.4] overflow-hidden rounded-t-[50%_30%] rounded-b-lg border-2",
                    isActive ? "border-gold shadow-2xl" : "border-gold/30"
                  )}
                >
                  <Image src={product.image} alt={product.name} fill sizes="260px" className="object-cover" />
                </div>
                {isActive && (
                  <div className="mt-4 text-center">
                    <p className="font-display text-lg text-ivory">{product.name}</p>
                    {product.fabricNote && <p className="mt-0.5 text-xs text-champagne/80">{product.fabricNote}</p>}
                    <p className="mt-1 text-sm font-semibold text-gold">{formatInr(product.price)}</p>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-ivory hover:bg-wine"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add to cart
                      </button>
                      <button
                        aria-label="Wishlist"
                        onClick={() => toggleWishlist(product)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 text-ivory"
                      >
                        <Heart className={cx("h-3.5 w-3.5", inWishlist(product.id) && "fill-gold text-gold")} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            aria-label="Previous"
            onClick={() => go(-1)}
            disabled={active === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Next"
            onClick={() => go(1)}
            disabled={active === products.length - 1}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
