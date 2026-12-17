"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { useUiStore } from "@/state/uiStore";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { getAllProducts } from "@/lib/catalog";
import { formatInr, cx } from "@/lib/format";

export function QuickViewModal() {
  const target = useUiStore((s) => s.quickView);
  const close = useUiStore((s) => s.closeQuickView);
  const openQuickView = useUiStore((s) => s.openQuickView);
  const addToCart = useCartStore((s) => s.add);
  const inWishlist = useWishlistStore((s) => s.has);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const [size, setSize] = useState<string | undefined>(undefined);
  const [added, setAdded] = useState(false);

  const list = useMemo(() => (target ? getAllProducts(target.category) : []), [target]);
  const index = useMemo(() => list.findIndex((p) => p.slug === target?.slug), [list, target]);
  const product = index >= 0 ? list[index] : undefined;

  // Reset the local size/added-to-bag state whenever the displayed product changes. Adjusting
  // state directly during render (rather than in an effect) avoids an extra render pass — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [lastProductId, setLastProductId] = useState(product?.id);
  if (product?.id !== lastProductId) {
    setLastProductId(product?.id);
    setSize(product?.sizes?.[0]);
    setAdded(false);
  }

  useEffect(() => {
    if (!target) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight" && index < list.length - 1) openQuickView({ category: target!.category, slug: list[index + 1].slug });
      if (e.key === "ArrowLeft" && index > 0) openQuickView({ category: target!.category, slug: list[index - 1].slug });
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [target, index, list, close, openQuickView]);

  return (
    <AnimatePresence>
      {target && product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl bg-ivory shadow-2xl sm:grid-cols-2"
          >
            <button
              aria-label="Close"
              onClick={close}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow"
            >
              <X className="h-4 w-4" />
            </button>

            {index > 0 && (
              <button
                aria-label="Previous product"
                onClick={() => openQuickView({ category: target.category, slug: list[index - 1].slug })}
                className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow sm:left-[calc(50%-1.25rem)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {index < list.length - 1 && (
              <button
                aria-label="Next product"
                onClick={() => openQuickView({ category: target.category, slug: list[index + 1].slug })}
                className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}

            <div className={cx("relative aspect-[3/4] sm:aspect-auto", product.isCutout ? "bg-ivory" : "")}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={product.isCutout ? "object-contain p-6" : "object-cover"}
                  style={product.isCutout ? { filter: "drop-shadow(0 20px 18px rgba(28,27,25,0.18))" } : undefined}
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-champagne/40 text-muted">No image</div>
              )}
            </div>

            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">{product.collection}</p>
                <h3 className="mt-1 font-display text-2xl text-charcoal">{product.name}</h3>
              </div>

              <div className="flex items-baseline gap-3">
                {product.salePrice ? (
                  <>
                    <span className="text-lg font-semibold text-maroon">{formatInr(product.salePrice)}</span>
                    <span className="text-sm text-muted line-through">{formatInr(product.price)}</span>
                  </>
                ) : (
                  <span className="text-lg font-semibold text-charcoal">{formatInr(product.price)}</span>
                )}
              </div>

              {product.fabricNote && <p className="text-sm text-muted">{product.fabricNote}</p>}

              {product.includedItems && product.includedItems.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted">Includes</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {product.includedItems.map((it) => (
                      <li key={it} className="rounded-full bg-champagne/40 px-2.5 py-1 text-xs text-charcoal">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.sizes && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted">Select a size</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={cx(
                          "rounded-full border px-3 py-1.5 text-sm transition",
                          size === s ? "border-charcoal bg-charcoal text-ivory" : "border-muted/40 text-charcoal hover:border-charcoal"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    addToCart(product, { size });
                    setAdded(true);
                  }}
                  className="flex-1 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-wine"
                >
                  {added ? "Added to bag ✓" : "Add to bag"}
                </button>
                <button
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWishlist(product)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-muted/40 text-charcoal transition hover:border-maroon"
                >
                  <Heart className={cx("h-4 w-4", inWishlist(product.id) && "fill-maroon text-maroon")} />
                </button>
              </div>

              <Link
                href={`/${product.category}/product/${product.slug}`}
                className="text-xs font-medium uppercase tracking-wide text-muted underline-offset-4 hover:text-charcoal hover:underline"
              >
                View full details
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
