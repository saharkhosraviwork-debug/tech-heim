"use client";

import CartHydration from "@/components/common/CartHydration";
import AuthHydration from "@/components/common/AuthHydration";
import StoreHydration from "@/components/common/StoreHydration";

export default function Providers({ children }) {
  return (
    <>
      <CartHydration />
      <AuthHydration />
      <StoreHydration/>
      {children}
    </>
  );
}
