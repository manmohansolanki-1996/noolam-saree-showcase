import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { getHomepageImage } from "@/lib/catalog";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";

export function FamilyEdit() {
  return (
    <section className="bg-champagne/15 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="THE FAMILY EDIT" title="Together in" accent="Tradition" support="Coordinated styling for the festivals and weddings every generation shows up for." />
        </ScrollReveal>
        <ScrollReveal y={0} rotateX={0} scale={1.12} className="relative mt-10 h-[460px] overflow-hidden rounded-2xl sm:h-[560px]">
          <Image src={getHomepageImage("familyEdit")} alt="A family dressed in coordinated festive NOOLAM styling" fill sizes="1200px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-3 p-7 sm:justify-start">
            {CATEGORY_KEYS.map((key) => (
              <Link
                key={key}
                href={`/${key}`}
                className="rounded-full bg-ivory/95 px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-ivory"
              >
                Shop {CATEGORY_CONFIG[key].label}&rsquo;s Look
              </Link>
            ))}
          </div>
        </ScrollReveal>
        <p className="mt-3 text-xs text-muted">
          Styling is editorial — individual pieces shown are not sold as a single matched set unless noted on the product page.
        </p>
      </div>
    </section>
  );
}
