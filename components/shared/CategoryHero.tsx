"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CinematicHero } from "./CinematicHero";
import type { CategoryConfig } from "@/lib/types";

export function CategoryHero({ config }: { config: CategoryConfig }) {
  const [useVideo, setUseVideo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && config.heroVideo) setUseVideo(true);
  }, [config.heroVideo]);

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
