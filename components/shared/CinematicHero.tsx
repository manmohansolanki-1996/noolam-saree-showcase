"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Ticker } from "./Ticker";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CinematicHero({
  background,
  eyebrow,
  headline,
  support,
  primaryCta,
  secondaryCta,
  tickerItems,
  extra,
}: {
  background: ReactNode;
  eyebrow: string;
  headline: string;
  support: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  tickerItems?: string[];
  extra?: ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Entrance, plays once on load regardless of scroll.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(bgRef.current, { scale: 1.22, filter: "brightness(0.7)" }, { scale: 1.06, filter: "brightness(1)", duration: 1.6 }, 0);
      tl.fromTo(".hero-eyebrow", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 0.3);
      tl.fromTo(".hero-headline", { opacity: 0, y: 40, rotateX: reduced ? 0 : -12, transformPerspective: 900 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.9 }, 0.45);
      tl.fromTo(".hero-support", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, 0.7);
      tl.fromTo(".hero-cta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.85);

      if (reduced) return;

      // Cinematic scroll-out: camera pushes in and content pulls back as the hero scrolls away.
      gsap.to(bgRef.current, {
        scale: 1.32,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(contentRef.current, {
        y: -90,
        opacity: 0,
        rotateX: 10,
        transformPerspective: 900,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "60% top", scrub: 0.6 },
      });
      gsap.to(overlayRef.current, {
        opacity: 0.92,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });

      // Subtle handheld-camera micro-sway: a slow, organic drift independent of scroll, so the
      // shot never feels perfectly locked-off — like a camera operator breathing, not a robot.
      gsap.to(bgRef.current, { x: "+=7", duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(bgRef.current, { y: "+=5", duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.4 });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative" style={{ height: "180vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ perspective: 1000 }}>
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          {background}
        </div>
        <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-charcoal/45" />

        <div ref={contentRef} className="absolute inset-x-0 bottom-24 mx-auto max-w-7xl px-6 will-change-transform">
          <p className="hero-eyebrow inline-block rounded-full bg-ivory/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ivory backdrop-blur-sm">
            {eyebrow}
          </p>
          <h1 className="hero-headline mt-5 max-w-2xl font-display text-5xl font-bold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
            {headline}
          </h1>
          <p className="hero-support mt-5 max-w-lg text-base text-ivory/85 sm:text-lg">{support}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="hero-cta">
              <MagneticButton className="inline-block">
                <Link href={primaryCta.href} className="flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-wine">
                  {primaryCta.label} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>
            <div className="hero-cta">
              <MagneticButton className="inline-block">
                <Link href={secondaryCta.href} className="flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-champagne">
                  {secondaryCta.label} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
          {extra}
        </div>

        {tickerItems && (
          <div className="absolute inset-x-0 bottom-0 z-10">
            <Ticker items={tickerItems} />
          </div>
        )}
      </div>
    </section>
  );
}
