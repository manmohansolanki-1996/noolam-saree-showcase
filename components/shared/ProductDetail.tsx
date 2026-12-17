"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { useRecentlyViewedStore } from "@/state/uiStore";
import { getRelatedProducts } from "@/lib/catalog";
import { formatInr, cx } from "@/lib/format";
import { ProductGrid } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";
import { RecentlyViewed } from "./RecentlyViewed";
import type { Product } from "@/lib/types";

export function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((s) => s.add);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const inWishlist = useWishlistStore((s) => s.has(product.id));
  const pushRecentlyViewed = useRecentlyViewedStore((s) => s.push);
  const related = getRelatedProducts(product, 4);

  useEffect(() => {
    pushRecentlyViewed(product.slug);
  }, [product.slug, pushRecentlyViewed]);

  return (
    <div>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <nav className="text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-charcoal">
            Home
          </Link>{" "}
          /{" "}
          <Link href={`/${product.category}`} className="capitalize hover:text-charcoal">
            {product.category}
          </Link>{" "}
          / <Link href={`/${product.category}/collection`} className="hover:text-charcoal">Collection</Link> /{" "}
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className={cx("relative aspect-[3/4] overflow-hidden rounded-2xl", product.isCutout ? "bg-ivory" : "bg-champagne/30")}>
            {product.image && (
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="600px"
                priority
                className={product.isCutout ? "object-contain p-8" : "object-cover"}
                style={product.isCutout ? { filter: "drop-shadow(0 22px 20px rgba(28,27,25,0.18))" } : undefined}
              />
            )}
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-muted">{product.collection}</p>
            <h1 className="mt-1 font-display text-3xl text-charcoal sm:text-4xl">{product.name}</h1>
            <p className="mt-1 text-xs text-muted">SKU {product.slug.toUpperCase()}</p>

            <div className="mt-4 flex items-baseline gap-3">
              {product.salePrice ? (
                <>
                  <span className="text-xl font-semibold text-maroon">{formatInr(product.salePrice)}</span>
                  <span className="text-sm text-muted line-through">{formatInr(product.price)}</span>
                </>
              ) : (
                <span className="text-xl font-semibold text-charcoal">{formatInr(product.price)}</span>
              )}
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              {product.name} from the {product.collection} edit — part of NOOLAM&rsquo;s {product.category} edit, considered for{" "}
              {product.subcategory.toLowerCase()} occasions.
              {product.fabricNote ? ` ${product.fabricNote}.` : ""}
            </p>

            {product.includedItems && product.includedItems.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">This look includes</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {product.includedItems.map((it) => (
                    <li key={it} className="rounded-full bg-champagne/40 px-3 py-1 text-xs text-charcoal">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.sizes && (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Select a size</p>
                  <button className="text-xs text-muted underline underline-offset-2">Size guide</button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={cx(
                        "rounded-full border px-4 py-2 text-sm transition",
                        size === s ? "border-charcoal bg-charcoal text-ivory" : "border-muted/40 text-charcoal hover:border-charcoal"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-2 text-sm text-charcoal">
              <span className="h-2 w-2 rounded-full bg-green-600" /> In stock — ships in 3–5 days (demo)
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center gap-3 rounded-full border border-muted/30 px-3 py-2">
                <button aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center text-sm">{quantity}</span>
                <button aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)}>
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(product, { size, quantity });
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1500);
                }}
                className="flex-1 rounded-full bg-maroon py-3 text-sm font-semibold text-ivory transition hover:bg-wine"
              >
                {added ? "Added to bag ✓" : "Add to bag"}
              </button>
              <button
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(product)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-muted/40 text-charcoal hover:border-maroon"
              >
                <Heart className={cx("h-4 w-4", inWishlist && "fill-maroon text-maroon")} />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-2 border-t border-muted/15 pt-5 text-xs text-muted">
              <p className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5" /> Shipping estimates shown at checkout.
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5" /> 7-day exchange window —{" "}
                <Link href="/policies#returns" className="underline underline-offset-2">
                  read our returns policy
                </Link>
                .
              </p>
              <p>Care: store folded in a cool, dry place; dry-clean recommended for embellished pieces.</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-champagne/15 px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="COMPLETE THE LOOK" title="You may also" accent="love" />
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}

      <RecentlyViewed exclude={product.slug} />
    </div>
  );
}
