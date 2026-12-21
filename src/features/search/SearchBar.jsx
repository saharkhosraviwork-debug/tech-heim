"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { productsData } from "@/constants/ProductData";

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchHistory, setSearchHistory] = useState([]);

  // پیدا کردن محصولات مشابه عبارت جستجو
  const searchResults = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
  );

  // ثبت عبارت جستجو
  const handleSearch = () => {
    const value = searchText.trim();

    if (!value) return;

    setSearchHistory((prev) => {
      const oldSearch = prev.find(
        (item) => item.name.toLowerCase() === value.toLowerCase(),
      );

      if (oldSearch) {
        return prev.map((item) =>
          item.name.toLowerCase() === value.toLowerCase()
            ? { ...item, count: item.count + 1 }
            : item,
        );
      }

      return [{ name: value, count: 1 }, ...prev];
    });
  };

  // مرتب کردن کلمات بر اساس تعداد جستجو
  const mostUsedKeywords = [...searchHistory].sort((a, b) => b.count - a.count);

  // انتخاب عبارت‌های قبلی
  const selectSearch = (value) => {
    setSearchText(value);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex h-11 w-full items-center justify-between rounded-[4px] bg-[#EDEDED] px-3  md:justify-center md:bg-transparent cursor-pointer md:px-1"
      >
        <span className="text-[14px] text-gray-500 md:hidden">
          What can we help you to find?
        </span>

        <img src="/icon/search-normal.svg" alt="search" className="h-5 w-5" />
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        width="w-full md:max-w-[750px]"
      >
        <div className="flex h-full flex-col gap-8 overflow-y-auto p-5 pt-8 md:p-8">
          <form
            className="w-full md:w-2/3"
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <div className="relative">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="What can we help you to find?"
                className="h-12 w-full rounded-[8px] border border-black py-2 pl-4 pr-12 text-[15px] outline-none transition-colors focus:border-hover"
              />

              <button
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-blog hover:text-hover"
              >
                <Search size={28} />
              </button>
            </div>
          </form>

          {searchText.trim() !== "" ? (
            <div>
              <h3 className="mb-4 text-[16px] font-semibold text-black">
                Search Results
              </h3>

              {searchResults.length > 0 ? (
                <div className="flex max-h-[240px] flex-col gap-3 overflow-y-auto">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      onClick={() => {
                        handleSearch();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-4 rounded-[8px] p-2 transition-colors hover:bg-gray-50"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-13 w-13 object-contain"
                      />

                      <span className="text-[13px] text-black transition-colors hover:text-hover">
                        {product.name}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] text-gray-400">
                  No products found with this name.
                </p>
              )}
            </div>
          ) : (
            /* تاریخچه و کلمات پرتکرار */
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* تاریخچه  */}
              <div className="flex flex-col">
                <h3 className="mb-5 text-[17px] font-semibold text-black">
                  The Most Searched Items
                </h3>

                <div className="flex w-full flex-wrap gap-x-6 gap-y-4">
                  {searchHistory.length > 0 ? (
                    searchHistory.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => selectSearch(item.name)}
                        className="w-fit text-left text-[15px] text-black transition-colors hover:text-hover"
                      >
                        {item.name}
                      </button>
                    ))
                  ) : (
                    <p className="text-[13px] text-gray-400">
                      Your recent searches will appear here.
                    </p>
                  )}
                </div>
              </div>

              {/* کلمات پرتکرار */}
              <div className="flex flex-col">
                <h3 className="mb-5 text-[17px] font-semibold text-black">
                  Most used keywords
                </h3>

                <div className="flex flex-wrap gap-x-4 gap-y-3">
                  {mostUsedKeywords.length > 0 ? (
                    mostUsedKeywords.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => selectSearch(item.name)}
                        className="w-fit text-left text-[15px] text-black transition-colors hover:text-hover"
                      >
                        {item.name}
                      </button>
                    ))
                  ) : (
                    <p className="text-[13px] text-gray-400">
                      No keywords searched yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
