"use client";

import { useEffect, useState } from "react";

function detectWebgl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** True once mounted on a desktop/tablet-width client that has WebGL and doesn't prefer reduced motion. */
export function useRich3DAllowed(): boolean | null {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 900px)").matches;
    setAllowed(!reduced && wide && detectWebgl());
  }, []);

  return allowed;
}
