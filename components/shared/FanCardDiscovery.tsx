"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { formatInr, cx } from "@/lib/format";
import { getFanCardProducts } from "@/lib/catalog";
import { useDragScroll } from "@/lib/useDragScroll";
import type { CategoryConfig, FanCard } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BASE_ROTATIONS = [-10, -5, -1, 3, 7, 11];
const BASE_LIFT = [10, 2, -6, -6, 2, 10];

function TiltCard({
  card,
  index,
  product,
  cardRef,
}: {
  card: FanCard;
  index: number;
  product: ReturnType<typeof getFanCardProducts>[number];
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const addToCart = useCartStore((s) => s.add);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const inWishlist = useWishlistStore((s) => s.has(product.id));
  const [justAdded, setJustAdded] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 18 });

  const base = BASE_ROTATIONS[index % BASE_ROTATIONS.length];
  const lift = BASE_LIFT[index % BASE_LIFT.length];

  return (
    <div ref={cardRef} className="fan-card-wrapper relative w-44 shrink-0 will-change-transform sm:w-52">
      <motion.div
        style={{ rotate: base, marginTop: lift, perspective: 800 }}
        whileHover={{ scale: 1.05, zIndex: 10 }}
        className="relative"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - rect.left) / rect.width - 0.5);
          my.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
      <motion.button
        type="button"
        style={{ rotateX, rotateY }}
        whileTap={{ scale: 0.95 }}
        className="relative block aspect-[3/4.6] w-full overflow-hidden rounded-2xl text-left shadow-lg"
      >
        <div className="absolute inset-0" style={{ backgroundColor: card.colorHex }} />
        <Image src={card.image} alt={card.title} fill sizes="220px" className="object-cover object-bottom mix-blend-normal" />
        <p className="absolute left-3 top-3 max-w-[85%] font-display text-xl font-extrabold uppercase leading-[0.95] text-ivory/90 drop-shadow-sm">
          {card.title}
        </p>
        <p className="absolute bottom-3 left-3 text-sm font-semibold text-ivory drop-shadow">{formatInr(card.price)}</p>
      </motion.button>

      <button
        aria-label="Wishlist"
        onClick={() => toggleWishlist(product)}
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ivory/90 shadow"
      >
        <Heart className={cx("h-3.5 w-3.5", inWishlist && "fill-maroon text-maroon")} />
      </button>
      <button
        aria-label="Add to bag"
        onClick={() => {
          addToCart(product);
          setJustAdded(true);
          setTimeout(() => setJustAdded(false), 1200);
        }}
        className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-ivory shadow transition hover:scale-105"
      >
        <Plus className="h-4 w-4" />
      </button>
      {justAdded && (
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-12 right-1 rounded-full bg-charcoal px-2.5 py-1 text-[10px] font-semibold text-ivory"
        >
          Added ✓
        </motion.span>
      )}
      </motion.div>
    </div>
  );
}

export function FanCardDiscovery({ config, cards }: { config: CategoryConfig; cards: FanCard[] }) {
  const products = getFanCardProducts(config.key);
  const rowRef = useRef<HTMLDivElement>(null);
  const { dragHandlers } = useDragScroll(rowRef);
  // cards.length is fixed for the life of this component, so each slot's ref callback populates
  // this array exactly once per mount — no render-phase reset needed (refs must not be written
  // during render).
  const cardEls = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const n = cardEls.current.length;
        const center = (n - 1) / 2;
        const stackStep = 150;

        cardEls.current.forEach((el, i) => {
          const distance = Math.abs(center - i);
          const stackX = (center - i) * stackStep;
          gsap.set(el, { zIndex: Math.round(100 - distance) });
          gsap.fromTo(
            el,
            { x: stackX, scale: 0.82 - distance * 0.05, opacity: 0.85 - distance * 0.18 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: rowRef.current,
                start: "top 90%",
                end: "top 45%",
                scrub: 0.6,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: rowRef, dependencies: [cards] }
  );

  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading title={config.fanTitle} support={config.fanHint} />
        </ScrollReveal>
        <div
          ref={rowRef}
          {...dragHandlers}
          className="mt-16 flex items-end justify-center gap-3 overflow-x-auto no-scrollbar px-4 pb-10 sm:gap-1 sm:px-0"
        >
          {cards.map((card, i) => (
            <TiltCard
              key={card.slug}
              card={card}
              index={i}
              product={products[i]}
              cardRef={(el) => {
                if (el) cardEls.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
