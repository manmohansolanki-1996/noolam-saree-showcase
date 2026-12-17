import Image from "next/image";
import { getHomepageImage } from "@/lib/catalog";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BrandStory() {
  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <ScrollReveal y={0} rotateX={0} scale={1.15} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={getHomepageImage("brandStory")} alt="Craft detail" fill sizes="600px" className="object-cover" />
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
            <span className="h-px w-6 bg-current" /> OUR CRAFT
          </p>
          <h2 className="mt-3 font-display text-3xl text-charcoal sm:text-4xl">Considered curation, not just collections.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            NOOLAM brings together Indian occasionwear for every generation under one roof — Women, Men and Kids, styled with
            the same eye for colour, proportion and detail. We work directly with our in-house design table to shape each
            season&rsquo;s edit, so every piece feels considered rather than mass-produced.
          </p>
          <p className="mt-4 text-xs text-muted">
            Specific fabric, weave and sourcing details are listed on each product page where available.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
