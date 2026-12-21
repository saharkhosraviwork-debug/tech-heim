"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronUp } from "lucide-react";
import UserMenu from "@/features/auth/UserMenu";
import CartButton from "@/features/cart/CartButton";
import SearchBar from "@/features/search/SearchBar";
import NavMenu, { categories } from "./NavMenu";
import Container from "@/components/common/Container";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(true);

  return (
    <header className="relative z-30 w-full bg-white ">
      <Container>
        {/* ردیف اصلی هدر */}
        <div className="relative flex w-full items-center justify-between gap-3 py-2">
          {/* منوی همبرگری موبایل */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="shrink-0 md:hidden"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>

          {/* لوگوی دسکتاپ و تبلت */}
          <Link href="/" className="hidden p-1 md:block lg:p-2">
            <img
              src="/icon/logo.svg"
              alt="Tech Heim"
              className="h-12 w-12 object-contain lg:h-14 lg:w-14"
            />
          </Link>

          {/* عنوان موبایل */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-[20px] font-semibold text-[#0951BE] md:hidden"
          >
            Tech Heim
          </Link>

          {/* منوی دسکتاپ */}
          <div className="hidden flex-1 items-center justify-center md:flex">
            <NavMenu />
          </div>

          {/* آیکن‌های سمت راست */}
          <div className="flex items-center gap-4 md:gap-5">
            <div className="hidden md:block">
              <SearchBar />
            </div>
            <CartButton />
            <UserMenu />
          </div>
        </div>

        {/* سرچ موبایل */}
        <div className="mb-3 w-full md:hidden">
          <SearchBar />
        </div>

        {/* منوی موبایل */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-[100] cursor-pointer md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {/* پس زمینه تیره */}
            <div className="absolute inset-0 bg-black/60" />

            {/* پنل منو */}
            <div
              className="absolute left-0 top-0 h-full w-[70%] max-w-[300px] overflow-y-auto bg-white px-4 py-5"
              onClick={(event) => event.stopPropagation()}
            >
              {/* دکمه بستن */}
              <div className="mb-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* عنوان محصولات */}
              <button
                type="button"
                onClick={() => setIsProductsOpen(!isProductsOpen)}
                className="flex w-full items-center justify-between text-[18px] text-hover"
              >
                Products
                <ChevronUp
                  size={16}
                  className={`transition-transform ${
                    isProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* دسته‌بندی‌ها */}
              {isProductsOpen && (
                <div className="mt-3 flex flex-col gap-3">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <button
                        key={category.name}
                        type="button"
                        className="flex items-center gap-2 text-left text-[15px] text-blog"
                      >
                        <Icon size={14} strokeWidth={1.5} />
                        <span>{category.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* لینک‌های پایین منو */}
              <nav className="mt-5 flex flex-col gap-4">
                {[
                  { title: "Blog", href: "/blog" },
                  { title: "FAQ", href: "/faq" },
                  { title: "Contact Us", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[17px] text-gray-700 hover:text-hover"
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        )}
      </Container>

      <div className="hidden h-px w-full bg-gray-200 md:block" />
    </header>
  );
}
