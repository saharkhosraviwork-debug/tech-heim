"use client";

import { useEffect } from "react";
import useCartStore from "@/stores/cart_store";

export default function CartHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return null;
}
