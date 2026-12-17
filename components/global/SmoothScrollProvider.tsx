"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Section heights depend on web-font metrics (Playfair Display / Manrope) and on images
    // that reflow their surrounding layout. ScrollTrigger caches pixel start/end positions at
    // creation time, so anything that settles after that (fonts swapping in, late images,
    // pinned-section spacers resizing) leaves every later trigger's calibration stale unless we
    // explicitly refresh once things have actually settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready?.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);
    const settleTimer = setTimeout(refresh, 800);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return () => {
        window.removeEventListener("load", refresh);
        clearTimeout(settleTimer);
      };
    }

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      // A gentle exponential ease-out — the scroll settles like a camera operator easing off a
      // dolly move rather than snapping to a stop, which reads as more "human-operated".
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time * 1000);
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(settleTimer);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
