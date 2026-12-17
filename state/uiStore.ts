"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CategoryKey } from "@/lib/types";

interface QuickViewTarget {
  category: CategoryKey;
  slug: string;
}

interface UiState {
  quickView: QuickViewTarget | null;
  openQuickView: (target: QuickViewTarget) => void;
  closeQuickView: () => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  quickView: null,
  openQuickView: (target) => set({ quickView: target }),
  closeQuickView: () => set({ quickView: null }),
  searchOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));

interface RecentlyViewedState {
  slugs: string[];
  push: (slug: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      slugs: [],
      push: (slug) =>
        set(() => ({
          slugs: [slug, ...get().slugs.filter((s) => s !== slug)].slice(0, 8),
        })),
    }),
    { name: "noolam-recently-viewed", skipHydration: true }
  )
);
