"use client";

import { useEffect } from "react";
import useAuthStore from "@/stores/auth_store";

export default function AuthHydration() {
  useEffect(() => {
    useAuthStore.persist.rehydrate();
  }, []);

  return null;
}
