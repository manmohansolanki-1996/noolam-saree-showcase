import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollStagger } from "@/components/shared/ScrollReveal";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";

export function ThreeWorldsFallback() {
  return (
    <ScrollStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3" y={80} rotateY={-22}>
      {CATEGORY_KEYS.map((key) => {
        const config = CATEGORY_CONFIG[key];
        return (
          <Link key={key} href={`/${key}`} className="group relative block h-[480px] overflow-hidden rounded-2xl">
            <Image
              src={config.heroImage}
              alt={config.tagline}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-champagne/90">{config.label}</p>
              <p className="mt-2 font-display text-2xl text-ivory">{config.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ivory underline-offset-4 group-hover:underline">
                Explore <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </ScrollStagger>
  );
}
