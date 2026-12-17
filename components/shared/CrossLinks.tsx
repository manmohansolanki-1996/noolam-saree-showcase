import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { ScrollReveal, ScrollStagger } from "./ScrollReveal";
import type { CategoryKey } from "@/lib/types";

export function CrossLinks({ current }: { current: CategoryKey }) {
  const others = CATEGORY_KEYS.filter((k) => k !== current);
  return (
    <section className="bg-ivory px-6 pb-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">Explore more of NOOLAM</p>
        </ScrollReveal>
        <ScrollStagger className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {others.map((key) => {
            const config = CATEGORY_CONFIG[key];
            return (
              <Link key={key} href={`/${key}`} className="group relative block h-48 overflow-hidden rounded-2xl">
                <Image src={config.heroImage} alt={config.tagline} fill sizes="500px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-champagne/80">{config.label}</p>
                    <p className="font-display text-xl text-ivory">{config.tagline}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ivory" />
                </div>
              </Link>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
