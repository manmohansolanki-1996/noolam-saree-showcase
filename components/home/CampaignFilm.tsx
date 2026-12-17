import Image from "next/image";
import Link from "next/link";
import { getHomepageImage } from "@/lib/catalog";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CampaignFilm() {
  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal y={0} rotateX={0} scale={1.12} className="relative h-[420px] overflow-hidden rounded-2xl sm:h-[520px]">
          <Image src={getHomepageImage("familyEdit")} alt="NOOLAM campaign" fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-charcoal/45" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne/90">THE NOOLAM CAMPAIGN</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl text-ivory sm:text-4xl">
              Every generation, dressed with the same devotion to detail.
            </h2>
            <Link
              href="/new-arrivals"
              className="mt-6 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-champagne"
            >
              Discover the Collection
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
