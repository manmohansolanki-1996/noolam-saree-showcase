"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/types";

interface WishlistState {
  items: Product[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: (product: Product) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: (product) =>
        set((state) => {
          const exists = state.items.some((p) => p.id === product.id);
          return { items: exists ? state.items.filter((p) => p.id !== product.id) : [...state.items, product] };
        }),
      remove: (id) => set((state) => ({ items: state.items.filter((p) => p.id !== id) })),
      has: (id) => get().items.some((p) => p.id === id),
    }),
    { name: "noolam-wishlist", partialize: (state) => ({ items: state.items }), skipHydration: true }
  )
);
