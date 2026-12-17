"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/shared/ProductCard";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { getAllProducts } from "@/lib/catalog";
import { cx } from "@/lib/format";
import type { CategoryKey } from "@/lib/types";

export default function NewArrivalsPage() {
  const [active, setActive] = useState<CategoryKey | "all">("all");

  const products = useMemo(() => {
    const keys = active === "all" ? CATEGORY_KEYS : [active];
    return keys.flatMap((k) => getAllProducts(k).filter((p) => p.isNew));
  }, [active]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-4xl text-charcoal">New Arrivals</h1>
      <p className="mt-2 text-sm text-muted">The newest pieces across Women, Men and Kids.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActive("all")}
          className={cx("rounded-full px-5 py-2.5 text-sm font-semibold transition", active === "all" ? "bg-charcoal text-ivory" : "bg-champagne/30 text-charcoal hover:bg-champagne/50")}
        >
          All
        </button>
        {CATEGORY_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={cx("rounded-full px-5 py-2.5 text-sm font-semibold transition", active === key ? "bg-charcoal text-ivory" : "bg-champagne/30 text-charcoal hover:bg-champagne/50")}
          >
            {CATEGORY_CONFIG[key].label}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <ProductGrid products={products} showCategoryTag={active === "all"} />
      </div>
    </div>
  );
}
