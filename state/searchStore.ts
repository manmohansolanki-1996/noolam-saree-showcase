"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SearchHistoryState {
  recent: string[];
  pushTerm: (term: string) => void;
  clear: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set, get) => ({
      recent: [],
      pushTerm: (term) => {
        const clean = term.trim();
        if (!clean) return;
        set({ recent: [clean, ...get().recent.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6) });
      },
      clear: () => set({ recent: [] }),
    }),
    { name: "noolam-search-history", skipHydration: true }
  )
);
