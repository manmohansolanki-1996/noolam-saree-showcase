"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";

export function BrandHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % CATEGORY_KEYS.length), 4500);
    return () => clearInterval(id);
  }, []);

  const current = CATEGORY_KEYS[index];

  return (
    <section className="relative h-[94vh] min-h-[600px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image src={CATEGORY_CONFIG[current].heroImage} alt={CATEGORY_CONFIG[current].label} fill priority className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/50" />

      <div className="absolute inset-x-0 bottom-24 mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne/90">NOOLAM · WOMEN · MEN · KIDS</p>
        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
          Heritage, Woven for Every Generation.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-ivory/85 sm:text-lg">
          Three worlds of Indian occasionwear. One enduring love for the details.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {CATEGORY_KEYS.map((key) => (
            <Link
              key={key}
              href={`/${key}`}
              className="rounded-full bg-ivory/95 px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-ivory"
            >
              {key === "kids" ? "Discover Kids" : `Explore ${CATEGORY_CONFIG[key].label}`}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {CATEGORY_KEYS.map((key, i) => (
            <button
              key={key}
              aria-label={`Show ${key}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
