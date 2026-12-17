"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, X } from "lucide-react";
import { useWishlistStore } from "@/state/wishlistStore";
import { useCartStore } from "@/state/cartStore";
import { formatInr } from "@/lib/format";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const remove = useWishlistStore((s) => s.remove);
  const addToCart = useCartStore((s) => s.add);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl text-charcoal">Your Wishlist</h1>
      <p className="mt-2 text-sm text-muted">{items.length} saved piece{items.length === 1 ? "" : "s"}.</p>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <Heart className="h-10 w-10 text-muted" />
          <p className="font-display text-xl text-charcoal">Nothing saved yet</p>
          <p className="max-w-xs text-sm text-muted">Tap the heart on any piece across Women, Men or Kids to save it here.</p>
          <div className="mt-4 flex gap-2">
            {CATEGORY_KEYS.map((key) => (
              <Link key={key} href={`/${key}`} className="rounded-full border border-muted/30 px-4 py-2 text-sm hover:border-charcoal">
                {CATEGORY_CONFIG[key].label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <ul className="mt-10 flex flex-col divide-y divide-muted/15">
          {items.map((product) => (
            <li key={product.id} className="flex items-center gap-4 py-5">
              <Link href={`/${product.category}/product/${product.slug}`} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-champagne/30">
                {product.image && <Image src={product.image} alt={product.name} fill className="object-cover" />}
              </Link>
              <div className="flex-1">
                <Link href={`/${product.category}/product/${product.slug}`} className="text-sm font-medium text-charcoal hover:underline">
                  {product.name}
                </Link>
                <p className="text-xs capitalize text-muted">
                  {product.category} · {product.subcategory}
                </p>
                <p className="mt-1 text-sm font-semibold text-charcoal">{formatInr(product.salePrice ?? product.price)}</p>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-ivory hover:bg-maroon"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add to bag
              </button>
              <button aria-label="Remove from wishlist" onClick={() => remove(product.id)} className="text-muted hover:text-maroon">
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
