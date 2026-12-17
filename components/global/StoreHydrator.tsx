"use client";

import { useEffect } from "react";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { useRecentlyViewedStore } from "@/state/uiStore";
import { useSearchHistoryStore } from "@/state/searchStore";

export function StoreHydrator() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useRecentlyViewedStore.persist.rehydrate();
    useSearchHistoryStore.persist.rehydrate();
  }, []);
  return null;
}
