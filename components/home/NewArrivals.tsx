import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProductGrid } from "@/components/shared/ProductCard";
import { getNewArrivals } from "@/lib/catalog";

export function NewArrivals() {
  const products = getNewArrivals(8);
  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="JUST IN" title="New" accent="Arrivals" support="Fresh across Women, Men and Kids." />
        </ScrollReveal>
        <div className="mt-10">
          <ProductGrid products={products} showCategoryTag />
        </div>
      </div>
    </section>
  );
}
