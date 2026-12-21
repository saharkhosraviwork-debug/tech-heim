"use client";

import { useRouter, useSearchParams } from "next/navigation";
import useAuthStore from "@/stores/auth_store";

import AccountLayout from "./AccountLayout";
import PersonalData from "../section/PersonalData";
import PaymentInstallments from "../section/PaymentInstallments";
import Orders from "../section/Orders";
import WishList from "../section/WishList";
import Discounts from "../section/Discounts";
import Security from "../section/Security";
import Notification from "../section/Notification";
import ContactUs from "../section/ContactUs";

const sections = {
  "Personal Data": PersonalData,
  "Payment & Installments": PaymentInstallments,
  Orders,
  "Wish list": WishList,
  Discounts,
  "Security & access": Security,
  Notification,
  "Contact Us": ContactUs,
};

export default function Account() {
  const user = useAuthStore((state) => state.user);
  const logOut = useAuthStore((state) => state.logOut);

  const router = useRouter();
  const searchParams = useSearchParams();

  const sectionFromUrl = searchParams.get("section");

  const activeSection = sections[sectionFromUrl]
    ? sectionFromUrl
    : "Personal Data";

  const ActiveSection = sections[activeSection];

  function handleSectionChange(section) {
    if (!section) {
      router.push("/account", { scroll: false });
      return;
    }

    router.push(`/account?section=${encodeURIComponent(section)}`, {
      scroll: false,
    });
  }

  return (
    <AccountLayout
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      user={user}
      onLogout={logOut}
      showMobileContent={Boolean(sectionFromUrl)}
    >
      <ActiveSection user={user} />
    </AccountLayout>
  );
}
