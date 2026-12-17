"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useHasMounted } from "@/lib/useHasMounted";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const SESSION_KEY = "noolam-entered";

export function EntrySplash() {
  const pathname = usePathname();
  const mounted = useHasMounted();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Only gate the homepage — a deep link to a category/product page (shared, searched,
    // bookmarked) should show that page immediately, not an unrelated brand splash first.
    // Whether to gate can only be known client-side (sessionStorage) on this specific mount —
    // it's a one-time "first paint of this tab" decision, not derived from props/previous
    // render, and nothing external changes it later in the same session.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (pathname === "/" && !sessionStorage.getItem(SESSION_KEY)) setOpen(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deliberately mount-only
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const id = requestAnimationFrame(() => enterRef.current?.focus());
    return () => {
      document.body.style.overflow = "";
      cancelAnimationFrame(id);
    };
  }, [open]);

  function enter() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setOpen(false);
  }

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-charcoal"
          role="dialog"
          aria-modal="true"
          aria-label="Enter NOOLAM"
        >
          <motion.div
            initial={reduced ? { opacity: 1 } : { scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: reduced ? 0 : 2.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image src="/generated/homepage/entry-splash.jpg" alt="" fill priority className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/25 to-charcoal/85" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.5, duration: reduced ? 0.2 : 1 }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <p className="font-display text-4xl tracking-[0.2em] text-ivory sm:text-5xl">NOOLAM</p>
            <div className="mt-4 flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[11px] uppercase tracking-[0.35em]">Women · Men · Kids</span>
              <span className="h-px w-8 bg-gold/60" />
            </div>
            <p className="mt-6 max-w-sm text-sm text-ivory/75">Heritage, woven for every generation.</p>

            <motion.button
              ref={enterRef}
              onClick={enter}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 rounded-sm border border-gold/70 px-10 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold outline-none transition hover:bg-gold hover:text-charcoal focus-visible:ring-2 focus-visible:ring-gold/70"
            >
              Enter
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
