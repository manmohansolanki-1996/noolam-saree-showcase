"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image as DreiImage } from "@react-three/drei";
import type { Group, Mesh, ShaderMaterial } from "three";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { getArchiveCards } from "@/lib/catalog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PANEL_X = [-3.2, 0, 3.2];
const BASE_ROTATION = [-0.5, 0, 0.5];

/** The custom shader material drei's <Image> builds internally, with its extra uniforms typed. */
interface DreiImageMaterial extends ShaderMaterial {
  opacity: number;
  grayscale: number;
}

function Panel({ url, index, progressRef }: { url: string; index: number; progressRef: React.RefObject<number> }) {
  const ref = useRef<Mesh>(null);
  const center = (index + 0.5) / 3;

  useFrame(() => {
    if (!ref.current) return;
    const progress = progressRef.current ?? 0;
    const distance = Math.abs(progress - center);
    const focus = 1 - Math.min(distance / 0.24, 1);
    const eased = focus * focus * (3 - 2 * focus); // smoothstep for a more dramatic settle

    ref.current.position.x = PANEL_X[index];
    ref.current.position.z = eased * 2.2;
    ref.current.position.y = -(1 - eased) * 0.3;
    ref.current.rotation.y = BASE_ROTATION[index] * (1 - eased);
    const scale = 1 + eased * 0.55;
    ref.current.scale.set(scale, scale, 1);
    const material = ref.current.material as DreiImageMaterial | undefined;
    if (material) {
      material.opacity = 0.4 + eased * 0.6;
      material.grayscale = (1 - eased) * 0.6;
    }
  });

  return <DreiImage ref={ref} url={url} scale={[2.7, 3.6]} transparent radius={0.08} />;
}

function Scene({ progressRef }: { progressRef: React.RefObject<number> }) {
  const groupRef = useRef<Group>(null);
  const { camera } = useThree();

  useFrame((state) => {
    const progress = progressRef.current ?? 0;
    if (groupRef.current) {
      groupRef.current.rotation.y = (progress - 0.5) * 0.22;
    }
    // Scroll-driven dolly plus a slow, organic handheld-camera sway (two mismatched sine periods
    // so it never repeats on a simple back-and-forth beat) — reads as a person holding the camera.
    const t = state.clock.elapsedTime;
    const sway = Math.sin(t * 0.35) * 0.05 + Math.sin(t * 0.23 + 1.3) * 0.03;
    const bob = Math.sin(t * 0.3 + 0.6) * 0.035;
    camera.position.x = Math.sin(progress * Math.PI) * 0.3 + sway;
    camera.position.y = bob;
    camera.lookAt(0, 0, 0);
  });

  const images = useMemo(
    () => CATEGORY_KEYS.map((key) => getArchiveCards(key)[0]?.image ?? CATEGORY_CONFIG[key].heroImage),
    []
  );

  return (
    <group ref={groupRef}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 3, 4]} intensity={1.2} />
      {images.map((url, i) => (
        <Panel key={CATEGORY_KEYS[i]} url={url} index={i} progressRef={progressRef} />
      ))}
    </group>
  );
}

export default function ThreeWorldsScene3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useGSAP(
    () => {
      gsap.to(progressRef, {
        current: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} style={{ height: "220vh" }} className="relative">
      <div className="sticky top-16 flex h-[78vh] flex-col justify-between">
        <div className="relative flex-1" aria-hidden="true">
          <Canvas camera={{ position: [0, 0, 7], fov: 38 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
            <Scene progressRef={progressRef} />
          </Canvas>
        </div>

        <div className="mx-auto grid w-full max-w-5xl grid-cols-3 gap-4 px-6 pb-4 text-center">
          {CATEGORY_KEYS.map((key) => {
            const config = CATEGORY_CONFIG[key];
            return (
              <Link
                key={key}
                href={`/${key}`}
                className="group flex flex-col items-center gap-1 rounded-xl px-3 py-3 transition hover:bg-champagne/30"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-muted">{config.label}</span>
                <span className="font-display text-base text-charcoal sm:text-lg">{config.tagline}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-maroon opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowUpRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
