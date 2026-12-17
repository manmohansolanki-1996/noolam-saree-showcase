"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { MagneticButton } from "@/components/shared/MagneticButton";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const } }),
};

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
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1, ease: "easeInOut" }, scale: { duration: 4.5, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image src={CATEGORY_CONFIG[current].heroImage} alt={CATEGORY_CONFIG[current].label} fill priority className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/50" />

      <div className="absolute inset-x-0 bottom-24 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne/90"
        >
          NOOLAM · WOMEN · MEN · KIDS
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.25}
          variants={fadeUp}
          className="mt-5 font-display text-5xl font-bold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
        >
          Heritage, Woven for Every Generation.
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="show"
          custom={0.4}
          variants={fadeUp}
          className="mx-auto mt-5 max-w-xl text-base text-ivory/85 sm:text-lg"
        >
          Three worlds of Indian occasionwear. One enduring love for the details.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.55}
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {CATEGORY_KEYS.map((key) => (
            <MagneticButton key={key} as="span" className="inline-block">
              <Link
                href={`/${key}`}
                className="block rounded-full bg-ivory/95 px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-ivory"
              >
                {key === "kids" ? "Discover Kids" : `Explore ${CATEGORY_CONFIG[key].label}`}
              </Link>
            </MagneticButton>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.7}
          variants={fadeUp}
          className="mt-6 flex items-center justify-center gap-2"
        >
          {CATEGORY_KEYS.map((key, i) => (
            <button
              key={key}
              aria-label={`Show ${key}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/40"}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
