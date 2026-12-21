"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  CircleDollarSign,
  LogOut,
  CircleUserRound,
} from "lucide-react";
import LoginModal from "./LoginModal";
import useAuthStore from "@/stores/auth_store";

export default function UserMenu() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logOut = useAuthStore((state) => state.logOut);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const router = useRouter();

  const isLogin = user !== null;

  // کلیک روی آیکن کاربر
 function handleUserClick() {
  // تا زمانی که اطلاعات کاربر بارگذاری نشده، کاری انجام نده
  if (!hasHydrated) return;

  if (isLogin) {
    setIsAccountMenuOpen((prev) => !prev);
  } else {
    setIsLoginOpen(true);
  }
}

  // خروج از حساب کاربری
  function handleLogout() {
    logOut();
    setIsAccountMenuOpen(false);
  }

  // رفتن به بخش موردنظر حساب کاربری
  function handleAccountClick(section) {
    router.push(`/account?section=${encodeURIComponent(section)}`);

    setIsAccountMenuOpen(false);
  }

  return (
    <>
      <div className="relative">
        {/* آیکن کاربر */}
        <button
          type="button"
          onClick={handleUserClick}
          className="cursor-pointer"
          aria-label="User account"
        >
          <img src="/icon/user.svg" alt="User" className="h-5 w-5" />
        </button>

        {isLogin && isAccountMenuOpen && (
          <div
            onClick={() => setIsAccountMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px]"
          />
        )}

        {/* منوی حساب کاربری */}
        {isLogin && isAccountMenuOpen && (
          <div className="absolute right-0 top-full z-50 mt-8 w-64 rounded-b-[8px] bg-white p-4 shadow-lg">
            <div
              onClick={() => handleAccountClick("Personal Data")}
              className="mb-4 cursor-pointer pb-3"
            >
              <p className="flex items-center gap-3 text-[17px] text-hover">
                <CircleUserRound size={28} className="text-gray-700" />

                {user?.fullName}
              </p>

              <p className="mt-1 pl-9 text-[13px] text-blog">{user?.email}</p>
            </div>

            {/* گزینه های حساب کاربری */}
            <div className="flex flex-col gap-5">
              <button
                type="button"
                onClick={() => handleAccountClick("Orders")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <ShoppingBag size={18} />
                Orders
              </button>

              <button
                type="button"
                onClick={() => handleAccountClick("Wish list")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <Heart size={18} />
                Wish List
              </button>

              <button
                type="button"
                onClick={() => handleAccountClick("Payment & Installments")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <CircleDollarSign size={18} />
                Payments
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2 pt-2 text-[16px] text-gray-600 hover:text-red-600"
              >
                <LogOut size={18} />
                Log out
              </button>
            </div>
          </div>
        )}
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
