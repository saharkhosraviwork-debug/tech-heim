"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FilterSection from "./FilterSection";
import { filterData } from "@/constants/filterData";

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "laptop";
  const filters = filterData[activeCategory] || [];

  const [discountOnly, setDiscountOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  function updateSearchParams(params) {
    router.push(`/product?${params.toString()}`, {
      scroll: false,
    });
  }

  function handleCheckboxChange(filterId, option) {
    const newSearchParams = new URLSearchParams(searchParams.toString());

    const selectedOptions = newSearchParams.getAll(filterId);

    newSearchParams.delete(filterId);

    if (selectedOptions.includes(option)) {
      selectedOptions
        .filter((item) => item !== option)
        .forEach((item) => newSearchParams.append(filterId, item));
    } else {
      selectedOptions.forEach((item) => newSearchParams.append(filterId, item));

      newSearchParams.append(filterId, option);
    }

    updateSearchParams(newSearchParams);
  }

  function handleClearAll() {
    const params = new URLSearchParams();

    params.set("category", activeCategory);

    updateSearchParams(params);

    setDiscountOnly(false);
    setMinPrice("");
    setMaxPrice("");
  }

  return (
    <section className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[17px] font-semibold text-black">Filters</h2>

        <button
          type="button"
          onClick={handleClearAll}
          className="text-[13px] text-hover"
        >
          Clear All
        </button>
      </div>

      {filters.map((filter) => (
        <div key={filter.id}>
          <FilterSection title={filter.title}>
            <div className="flex flex-col gap-3">
              {filter.options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-2 text-[14px]"
                >
                  <input
                    type="checkbox"
                    checked={searchParams.getAll(filter.id).includes(option)}
                    onChange={() => handleCheckboxChange(filter.id, option)}
                    className="peer sr-only"
                  />

                  <span className="relative flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-[3px] border border-gray-400 after:absolute after:text-[12px] after:font-bold after:text-white after:content-['✓'] after:opacity-0 peer-checked:border-hover peer-checked:bg-hover peer-checked:after:opacity-100" />

                  {option}
                </label>
              ))}
            </div>
          </FilterSection>

          {filter.id === "brand" && (
            <>
              <section className="flex items-center justify-between border-b border-gray-300 py-4">
                <span className="text-[15px] font-medium text-black">
                  Discount
                </span>

                <button
                  type="button"
                  onClick={() => setDiscountOnly(!discountOnly)}
                  className={`relative h-[22px] w-[55px] rounded-full transition-colors ${
                    discountOnly ? "bg-hover" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-[3px] h-[16px] w-[16px] rounded-full bg-white transition-all ${
                      discountOnly ? "left-[35px]" : "left-[3px]"
                    }`}
                  />
                </button>
              </section>

              <FilterSection title="Price">
                <div className="flex items-center justify-center gap-4">
                  <input
                    type="number"
                    placeholder="min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="h-[35px] w-[80px] min-w-0 rounded-[8px] border border-gray-500 px-2 text-center text-[14px] outline-none focus:border-hover"
                  />

                  <input
                    type="number"
                    placeholder="max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="h-[35px] w-[80px] min-w-0 rounded-[8px] border border-gray-500 px-2 text-center text-[14px] outline-none focus:border-hover"
                  />
                </div>

                <div className="mt-6">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    className="w-full cursor-pointer accent-hover"
                  />
                </div>
              </FilterSection>
            </>
          )}
        </div>
      ))}
    </section>
  );
}
