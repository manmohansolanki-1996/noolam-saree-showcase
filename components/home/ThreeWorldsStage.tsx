"use client";

import dynamic from "next/dynamic";
import { useRich3DAllowed } from "@/lib/useWebglSupport";
import { ThreeWorldsFallback } from "./ThreeWorldsFallback";

const ThreeWorldsScene3D = dynamic(() => import("./ThreeWorldsScene3D"), { ssr: false });

export function ThreeWorldsStage() {
  const rich3D = useRich3DAllowed();

  // While we haven't determined capability yet (first client tick), render the
  // always-correct static fallback so there's no flash of missing content.
  if (rich3D === null || rich3D === false) {
    return <ThreeWorldsFallback />;
  }

  return <ThreeWorldsScene3D />;
}
