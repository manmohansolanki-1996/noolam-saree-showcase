"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import type { CategoryConfig, Reel } from "@/lib/types";

const ROTATIONS = [-18, -10, 0, 10, 18];

export function MuseReels({ config, reels }: { config: CategoryConfig; reels: Reel[] }) {
  const [active, setActive] = useState(2);
  const [viewer, setViewer] = useState(false);

  function go(delta: number) {
    setActive((i) => Math.min(reels.length - 1, Math.max(0, i + delta)));
  }

  return (
    <section className="bg-charcoal px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading tone="light" eyebrow={`${config.label.toUpperCase()} EDIT`} title={config.reelsTitle} />
        </ScrollReveal>

        <div className="relative mt-16 flex h-[420px] items-center justify-center" style={{ perspective: 1200 }}>
          {reels.map((reel, i) => {
            const distance = i - active;
            const rotation = ROTATIONS[Math.max(0, Math.min(ROTATIONS.length - 1, i - active + 2))] ?? distance * 10;
            return (
              <motion.button
                key={reel.slug}
                onClick={() => (distance === 0 ? setViewer(true) : setActive(i))}
                animate={{
                  x: distance * 150,
                  rotate: distance * 8,
                  scale: distance === 0 ? 1 : 0.82,
                  opacity: Math.abs(distance) > 2 ? 0 : distance === 0 ? 1 : 0.55,
                  zIndex: 10 - Math.abs(distance),
                }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="absolute aspect-[9/16] w-40 overflow-hidden rounded-2xl border border-ivory/10 shadow-2xl sm:w-48"
              >
                <Image src={reel.image} alt={reel.title} fill sizes="200px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent" />
                {distance === 0 && (
                  <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                    <p className="text-[10px] uppercase tracking-wide text-champagne/80">{reel.location}</p>
                    <p className="font-display text-sm text-ivory">{reel.title}</p>
                    <p className="text-[10px] text-ivory/60">{reel.duration}</p>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Previous reel"
            onClick={() => go(-1)}
            disabled={active === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs uppercase tracking-wide text-champagne/70">
            {active + 1} / {reels.length}
          </span>
          <button
            aria-label="Next reel"
            onClick={() => go(1)}
            disabled={active === reels.length - 1}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {viewer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/95 p-6"
            onClick={() => setViewer(false)}
          >
            <button
              aria-label="Close"
              onClick={() => setViewer(false)}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[9/16] w-full max-w-sm">
              <Image src={reels[active].image} alt={reels[active].title} fill sizes="400px" className="rounded-xl object-cover" />
              <div className="absolute inset-x-0 bottom-0 rounded-b-xl bg-gradient-to-t from-charcoal/85 p-5">
                <p className="text-xs uppercase tracking-wide text-champagne/80">{reels[active].location}</p>
                <p className="font-display text-xl text-ivory">{reels[active].title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
