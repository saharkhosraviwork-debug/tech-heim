import { Suspense } from "react";
import Account from "@/features/account/components/Account";

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center">Loading...</div>}>
      <Account />
    </Suspense>
  );
}
