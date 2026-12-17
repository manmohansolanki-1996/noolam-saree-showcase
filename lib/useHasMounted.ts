"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True once hydrated on the client; false during SSR and the first client render. */
export function useHasMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
