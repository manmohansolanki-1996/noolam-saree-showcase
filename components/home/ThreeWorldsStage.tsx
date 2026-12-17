"use client";

import dynamic from "next/dynamic";
import { useRich3DAllowed } from "@/lib/useWebglSupport";
import { ThreeWorldsFallback } from "./ThreeWorldsFallback";

const ThreeWorldsScene3D = dynamic(() => import("./ThreeWorldsScene3D"), { ssr: false });

export function ThreeWorldsStage() {
  const rich3D = useRich3DAllowed();

  // During SSR and the first client render this is false (matching the server), so there's no
  // flash of missing content; it flips to the real value immediately after hydration.
  if (!rich3D) {
    return <ThreeWorldsFallback />;
  }

  return <ThreeWorldsScene3D />;
}
