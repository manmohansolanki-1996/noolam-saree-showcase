"use client";

import { useSyncExternalStore } from "react";

let cachedWebgl: boolean | null = null;

function detectWebgl(): boolean {
  if (cachedWebgl !== null) return cachedWebgl;
  try {
    const canvas = document.createElement("canvas");
    cachedWebgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    cachedWebgl = false;
  }
  return cachedWebgl;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const WIDE_QUERY = "(min-width: 900px)";

function getSnapshot(): boolean {
  const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  const wide = window.matchMedia(WIDE_QUERY).matches;
  return !reduced && wide && detectWebgl();
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribe(callback: () => void): () => void {
  const mqReduced = window.matchMedia(REDUCED_MOTION_QUERY);
  const mqWide = window.matchMedia(WIDE_QUERY);
  mqReduced.addEventListener("change", callback);
  mqWide.addEventListener("change", callback);
  return () => {
    mqReduced.removeEventListener("change", callback);
    mqWide.removeEventListener("change", callback);
  };
}

/** True on a desktop/tablet-width client that has WebGL and doesn't prefer reduced motion. */
export function useRich3DAllowed(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
