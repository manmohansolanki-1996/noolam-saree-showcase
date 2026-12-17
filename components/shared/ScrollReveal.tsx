"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  rotateX?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  start?: string;
  as?: "div" | "section";
};

export function ScrollReveal({
  children,
  className,
  y = 50,
  rotateX = -8,
  scale = 1,
  delay = 0,
  duration = 0.9,
  start = "top 85%",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y, rotateX, scale, transformPerspective: 800 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: ref }
  );

  const Comp = as;
  return (
    <Comp ref={ref as any} className={className} style={{ willChange: "transform, opacity" }}>
      {children}
    </Comp>
  );
}

export function ScrollStagger({
  children,
  className,
  stagger = 0.08,
  y = 60,
  rotateY = -18,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  rotateY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const items = ref.current.children;
      gsap.fromTo(
        items,
        { opacity: 0, y, rotateY, transformPerspective: 1000 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.8,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
