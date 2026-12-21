"use client";

import { useEffect } from "react";

import useCartStore from "@/stores/cart_store";
import useFavoritesStore from "@/stores/favorites_store";

export default function StoreHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useFavoritesStore.persist.rehydrate();
  }, []);

  return null;
}