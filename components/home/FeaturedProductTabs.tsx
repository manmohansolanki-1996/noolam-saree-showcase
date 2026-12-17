"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProductGrid } from "@/components/shared/ProductCard";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { getFeaturedProducts } from "@/lib/catalog";
import { cx } from "@/lib/format";
import type { CategoryKey } from "@/lib/types";

export function FeaturedProductTabs() {
  const [active, setActive] = useState<CategoryKey>("women");

  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="CURATED FOR YOU" title="The NOOLAM" accent="Edit" />
        </ScrollReveal>

        <div role="tablist" aria-label="Shop by category" className="mt-8 flex gap-2">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={cx(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition",
                active === key ? "bg-charcoal text-ivory" : "bg-champagne/30 text-charcoal hover:bg-champagne/50"
              )}
            >
              {CATEGORY_CONFIG[key].label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-10">
          <ProductGrid products={getFeaturedProducts(active, 8)} />
        </div>
      </div>
    </section>
  );
}
