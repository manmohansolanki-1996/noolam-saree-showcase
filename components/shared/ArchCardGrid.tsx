"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import type { ArchiveCard, CategoryConfig } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SHAPE_RADIUS: Record<CategoryConfig["archiveShape"], string> = {
  temple: "rounded-t-[50%_35%] rounded-b-md",
  palace: "rounded-t-3xl rounded-b-md",
  soft: "rounded-t-full rounded-b-xl",
};

function ArchFrame({
  card,
  shape,
  category,
  cardRef,
}: {
  card: ArchiveCard;
  shape: CategoryConfig["archiveShape"];
  category: string;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <Link href={`/${category}/collection`} className="group block shrink-0">
      <div ref={cardRef} className="arch-card relative w-40 transition-transform duration-300 will-change-transform sm:w-44">
        {shape === "temple" && <span className="absolute -top-3 left-1/2 h-4 w-1 -translate-x-1/2 bg-gold" aria-hidden />}
        {shape !== "soft" && <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-gold" aria-hidden />}
        <div
          className={cx(
            "relative aspect-[3/4.2] w-full overflow-hidden border-2 border-gold/80 shadow-sm transition-all duration-300 group-hover:border-gold group-hover:shadow-[0_0_24px_rgba(198,161,91,0.35)]",
            SHAPE_RADIUS[shape]
          )}
        >
          <Image
            src={card.image}
            alt={card.title}
            fill
            sizes="200px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wider text-charcoal">{card.title}</p>
      </div>
    </Link>
  );
}

export function ArchCardGrid({ config, cards }: { config: CategoryConfig; cards: ArchiveCard[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  // cards.length is fixed for the life of this component, so each slot's ref callback populates
  // this array exactly once per mount — no render-phase reset needed (refs must not be written
  // during render).
  const cardEls = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ mobile: "(max-width: 639px), (prefers-reduced-motion: reduce)" }, () => {
        gsap.fromTo(
          cardEls.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: stageRef.current, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
      });

      mm.add(
        {
          desktop: "(min-width: 640px) and (prefers-reduced-motion: no-preference)",
        },
        () => {
          const progress = { value: 0 };
          const n = cardEls.current.length;

          gsap.to(progress, {
            value: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top top",
              end: "+=220%",
              scrub: 0.5,
              pin: true,
              onUpdate: () => applyDepth(progress.value),
            },
          });

          function applyDepth(p: number) {
            const finale = gsap.utils.clamp(0, 1, (p - 0.85) / 0.15);
            cardEls.current.forEach((el, i) => {
              const center = (i + 0.5) / n;
              const distance = Math.abs(p - center);
              const focus = gsap.utils.clamp(0, 1, 1 - distance / 0.16);
              const eased = focus * focus * (3 - 2 * focus);
              const scale = 1 + eased * 0.22 * (1 - finale);
              const z = eased * 60 * (1 - finale);
              const grayscale = (1 - eased) * 0.75 * (1 - finale);
              const opacity = 0.55 + eased * 0.45 + finale * (1 - (0.55 + eased * 0.45));
              el.style.transform = `translateZ(${z}px) scale(${scale})`;
              el.style.filter = `grayscale(${grayscale})`;
              el.style.opacity = String(opacity);
            });
          }

          applyDepth(0);

          return () => {
            cardEls.current.forEach((el) => {
              el.style.transform = "";
              el.style.filter = "";
              el.style.opacity = "";
            });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [cards] }
  );

  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow={`THE NOOLAM ${config.key === "kids" ? "LITTLE " : ""}ARCHIVE`}
            title={config.archiveTitle}
            accent={config.archiveHeadlineAccent}
            support={config.archiveSupport}
          />
        </ScrollReveal>

        <div ref={stageRef} className="mt-12 flex items-center" style={{ perspective: 1200 }}>
          <div className="flex w-full gap-6 overflow-x-auto no-scrollbar pb-4 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible lg:grid-cols-6">
            {cards.map((card, i) => (
              <ArchFrame
                key={card.slug}
                card={card}
                shape={config.archiveShape}
                category={config.key}
                cardRef={(el) => {
                  if (el) cardEls.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
