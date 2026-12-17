"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "./ProductCard";
import { cx } from "@/lib/format";
import { getAllProducts } from "@/lib/catalog";
import type { CategoryConfig, Product } from "@/lib/types";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc";

const SORT_LABELS: Record<SortKey, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

const PAGE_SIZE = 12;

function matchesFilter(product: Product, value: string): boolean {
  const v = value.toLowerCase();
  if (v === "all") return true;
  if (v === "new") return Boolean(product.isNew);
  return (
    product.subcategory.toLowerCase().includes(v) ||
    product.collection.toLowerCase().includes(v) ||
    product.tags.some((t) => t.toLowerCase().includes(v))
  );
}

export function CollectionBrowser({ config }: { config: CategoryConfig }) {
  const searchParams = useSearchParams();
  const urlFilter = searchParams.get("filter");

  const allProducts = useMemo(() => getAllProducts(config.key), [config.key]);

  const initialFilter = useMemo(() => {
    if (!urlFilter) return "all";
    const lower = urlFilter.toLowerCase();
    if (lower === "new") return "new";
    const match = config.railFilters.find((f) => f.value.toLowerCase().includes(lower) || f.label.toLowerCase().includes(lower));
    const hasAny = match && allProducts.some((p) => matchesFilter(p, match.value));
    return hasAny ? match!.value : "all";
  }, [urlFilter, config.railFilters, allProducts]);

  const [filter, setFilter] = useState(initialFilter);
  const [sort, setSort] = useState<SortKey>("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const filterOptions = [{ label: "All Pieces", value: "all" }, ...config.railFilters.filter((f) => f.value !== "all"), { label: "New Arrivals", value: "new" }];

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => matchesFilter(p, filter));
    if (maxPrice) list = list.filter((p) => p.price <= maxPrice);
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "newest") sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "featured") sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    return sorted;
  }, [allProducts, filter, sort, maxPrice]);

  const priceCeiling = Math.max(...allProducts.map((p) => p.price));

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-charcoal">
          Home
        </Link>{" "}
        / <Link href={`/${config.key}`} className="hover:text-charcoal">{config.label}</Link> / <span className="text-charcoal">Collection</span>
      </nav>

      <h1 className="mt-3 font-display text-4xl text-charcoal">{config.label} Collection</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">{config.heroSupport}</p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">{filtered.length} pieces</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center gap-2 rounded-full border border-muted/30 px-4 py-2 text-sm lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
          <label className="flex items-center gap-2 text-sm text-charcoal">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-muted/30 bg-ivory px-3 py-2 text-sm focus:outline-none"
            >
              {Object.entries(SORT_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <FilterPanel
            filterOptions={filterOptions}
            filter={filter}
            setFilter={(v) => {
              setFilter(v);
              setVisible(PAGE_SIZE);
            }}
            priceCeiling={priceCeiling}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </aside>

        <div>
          <ProductGrid products={filtered.slice(0, visible)} />
          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full border border-muted/30 px-6 py-2.5 text-sm font-semibold text-charcoal hover:border-charcoal"
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[75] lg:hidden">
          <div className="absolute inset-0 bg-charcoal/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-ivory p-6">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg">Filters</p>
              <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <FilterPanel
                filterOptions={filterOptions}
                filter={filter}
                setFilter={(v) => {
                  setFilter(v);
                  setVisible(PAGE_SIZE);
                }}
                priceCeiling={priceCeiling}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
              />
            </div>
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-charcoal py-3 text-sm font-semibold text-ivory"
            >
              Show {filtered.length} pieces
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPanel({
  filterOptions,
  filter,
  setFilter,
  priceCeiling,
  maxPrice,
  setMaxPrice,
}: {
  filterOptions: { label: string; value: string }[];
  filter: string;
  setFilter: (v: string) => void;
  priceCeiling: number;
  maxPrice: number | null;
  setMaxPrice: (v: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Type</p>
        <div className="mt-3 flex flex-col gap-1">
          {filterOptions.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cx(
                "rounded-lg px-3 py-2 text-left text-sm transition",
                filter === f.value ? "bg-maroon text-ivory" : "text-charcoal hover:bg-champagne/30"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Price, up to ₹{(maxPrice ?? priceCeiling).toLocaleString("en-IN")}</p>
        <input
          type="range"
          min={1000}
          max={priceCeiling}
          step={500}
          value={maxPrice ?? priceCeiling}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-maroon"
        />
        {maxPrice && (
          <button onClick={() => setMaxPrice(null)} className="mt-1 text-xs text-muted underline">
            Reset price
          </button>
        )}
      </div>

      {(filter !== "all" || maxPrice) && (
        <button
          onClick={() => {
            setFilter("all");
            setMaxPrice(null);
          }}
          className="text-left text-xs font-semibold uppercase tracking-wide text-maroon"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
