"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { formatInr, cx } from "@/lib/format";
import { useWishlistStore } from "@/state/wishlistStore";
import { useUiStore } from "@/state/uiStore";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  priority = false,
  showCategoryTag = false,
}: {
  product: Product;
  priority?: boolean;
  showCategoryTag?: boolean;
}) {
  const inWishlist = useWishlistStore((s) => s.has(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const openQuickView = useUiStore((s) => s.openQuickView);

  return (
    <div className="group relative flex flex-col">
      <button
        type="button"
        onClick={() => openQuickView({ category: product.category, slug: product.slug })}
        className={cx(
          "relative aspect-[3/4] w-full overflow-hidden rounded-xl text-left",
          product.isCutout ? "bg-ivory" : "bg-champagne/30"
        )}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw"
          className={cx(
            "transition-transform duration-500 ease-out group-hover:scale-105",
            product.isCutout ? "object-contain p-6" : "object-cover"
          )}
          style={product.isCutout ? { filter: "drop-shadow(0 14px 12px rgba(28,27,25,0.16))" } : undefined}
        />
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal">
            New
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-charcoal/70 py-2 text-center text-xs uppercase tracking-wider text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Quick view
        </span>
      </button>
      <button
        type="button"
        aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        onClick={() => toggleWishlist(product)}
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-sm transition hover:scale-105"
      >
        <Heart className={cx("h-4 w-4", inWishlist && "fill-maroon text-maroon")} />
      </button>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <Link
            href={`/${product.category}/product/${product.slug}`}
            className="text-sm font-medium text-charcoal hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-xs uppercase tracking-wide text-muted">
            {showCategoryTag ? `${product.category} · ${product.subcategory}` : product.subcategory}
          </p>
        </div>
        <div className="shrink-0 text-right">
          {product.salePrice ? (
            <>
              <p className="text-sm font-semibold text-maroon">{formatInr(product.salePrice)}</p>
              <p className="text-xs text-muted line-through">{formatInr(product.price)}</p>
            </>
          ) : (
            <p className="text-sm font-semibold text-charcoal">{formatInr(product.price)}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({ products, showCategoryTag = false }: { products: Product[]; showCategoryTag?: boolean }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-muted/40 py-20 text-center">
        <p className="font-display text-xl text-charcoal">No pieces here yet</p>
        <p className="text-sm text-muted">Try a different filter, or explore the full edit.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} priority={i < 4} showCategoryTag={showCategoryTag} />
      ))}
    </div>
  );
}
