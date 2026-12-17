"use client";

import { useRecentlyViewedStore } from "@/state/uiStore";
import { getProductsBySlugs } from "@/lib/catalog";
import { ProductGrid } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const slugs = useRecentlyViewedStore((s) => s.slugs).filter((s) => s !== exclude);
  if (slugs.length === 0) return null;
  const products = getProductsBySlugs(slugs).slice(0, 4);
  if (products.length === 0) return null;

  return (
    <section className="bg-ivory px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="YOUR HISTORY" title="Recently" accent="Viewed" />
        <div className="mt-8">
          <ProductGrid products={products} showCategoryTag />
        </div>
      </div>
    </section>
  );
}
