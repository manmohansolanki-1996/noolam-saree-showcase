"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { cx } from "@/lib/format";
import type { CategoryConfig } from "@/lib/types";

function PhotoColumn({ images, direction }: { images: string[]; direction: "up" | "down" }) {
  const loop = [...images, ...images];
  return (
    <div className="relative h-[520px] w-28 overflow-hidden sm:w-36" style={{ maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)" }}>
      <div className={direction === "up" ? "flex flex-col gap-3 animate-scroll-up" : "flex flex-col gap-3 animate-scroll-down"}>
        {loop.map((src, i) => (
          <div key={i} className="relative h-44 w-full overflow-hidden rounded-lg">
            <Image src={src} alt="" fill sizes="150px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function MuseFilm({ config, poster, lifestyle }: { config: CategoryConfig; poster: string; lifestyle: string[] }) {
  const [lightbox, setLightbox] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const left = lifestyle.slice(0, 3);
  const right = lifestyle.slice(3, 6);

  const videoSrc = config.museVideo;
  const posterSrc = config.museVideoPoster || poster;
  const hasAudio = Boolean(config.museVideoHasAudio);

  function openAndPlay() {
    setLightbox(true);
    setPlaying(true);
    // Video element mounts fresh inside the lightbox; give it a tick before calling play().
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  }

  function close() {
    videoRef.current?.pause();
    setLightbox(false);
    setPlaying(false);
  }

  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading align="center" title={config.filmTitle.split(" ").slice(0, -1).join(" ") || config.filmTitle} accent={config.filmTitle.split(" ").slice(-1).join(" ")} />
        </ScrollReveal>

        <div className="mt-12 flex items-center justify-center gap-4 sm:gap-8">
          <div className="hidden sm:flex sm:gap-3">
            <PhotoColumn images={left} direction="up" />
          </div>

          <ScrollReveal y={0} rotateX={0} scale={1.1} className="w-full max-w-2xl">
            <button
              onClick={videoSrc ? openAndPlay : undefined}
              disabled={!videoSrc}
              className="group relative aspect-video w-full overflow-hidden rounded-xl border-4 border-gold/70 shadow-xl disabled:cursor-default"
            >
              <Image src={posterSrc} alt={`${config.label} campaign`} fill sizes="700px" className="object-cover" />
              {videoSrc ? (
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/15 transition-colors group-hover:bg-charcoal/30">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-lg transition group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
              ) : (
                <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/60 px-3 py-1 text-[10px] uppercase tracking-wide text-ivory">
                  Campaign editorial · film coming soon
                </span>
              )}
            </button>
          </ScrollReveal>

          <div className="hidden sm:flex sm:gap-3">
            <PhotoColumn images={right} direction="down" />
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href={`/${config.key}/collection`} className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory hover:bg-wine">
            {config.filmCta}
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && videoSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/90 p-6"
            onClick={close}
          >
            <button
              aria-label="Close"
              onClick={close}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-lg" onClick={(e) => e.stopPropagation()}>
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                muted={muted}
                loop
                playsInline
                controls={false}
                className="h-full w-full object-cover"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-charcoal/70 to-transparent p-4">
                <button
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => (playing ? videoRef.current?.pause() : videoRef.current?.play())}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                </button>
                {hasAudio && (
                  <button
                    aria-label={muted ? "Unmute" : "Mute"}
                    onClick={() => setMuted((m) => !m)}
                    className={cx(
                      "flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wide",
                      "bg-ivory/90 text-charcoal"
                    )}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    {muted ? "Sound off" : "Sound on"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
