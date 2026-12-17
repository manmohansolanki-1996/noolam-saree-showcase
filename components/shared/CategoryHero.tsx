"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { CinematicHero } from "./CinematicHero";
import type { CategoryConfig } from "@/lib/types";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getSnapshot(): boolean {
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribe(callback: () => void): () => void {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/** True once hydrated on a client that doesn't prefer reduced motion. False during SSR. */
function useMotionAllowed(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function CategoryHero({ config }: { config: CategoryConfig }) {
  const motionAllowed = useMotionAllowed();
  const useVideo = motionAllowed && Boolean(config.heroVideo);

  const background = useVideo ? (
    <video
      autoPlay
      muted
      loop
      playsInline
      poster={config.heroVideoPoster}
      className="h-full w-full object-cover"
    >
      <source src={config.heroVideo} type="video/mp4" />
    </video>
  ) : (
    <Image
      src={config.heroVideoPoster || config.heroImage}
      alt={config.heroHeadline}
      fill
      priority
      className="object-cover"
    />
  );

  return (
    <CinematicHero
      background={background}
      eyebrow={config.heroEyebrow}
      headline={config.heroHeadline}
      support={config.heroSupport}
      primaryCta={{ label: config.heroPrimaryCta, href: `/${config.key}/collection` }}
      secondaryCta={{ label: config.heroSecondaryCta, href: `/${config.key}/collection` }}
      tickerItems={config.tickerItems}
    />
  );
}
