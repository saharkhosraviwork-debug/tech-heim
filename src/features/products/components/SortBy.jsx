"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: ascending" },
  { value: "price-desc", label: "Price: descending" },
  { value: "newest", label: "New Arrivals" },
];

export default function SortBy({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = sortOptions.find((option) => option.value === value);

  function handleSelect(optionValue) {
    onChange(optionValue);
    setIsOpen(false);
  }

  return (
    <div className="relative w-[160px]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-[35px] w-full cursor-pointer items-center justify-between rounded-[8px] bg-white px-3 text-[14px] text-black shadow-[0_2px_12px_rgba(0,0,0,0.07)] outline-none transition-all hover:bg-gray-50"
      >
        <span>{selectedOption?.label || "Featured"}</span>

        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-[42px] z-40 w-full overflow-hidden rounded-[10px] border border-gray-100 bg-white p-1 shadow-lg">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-[7px] px-3 py-2.5 text-left text-[13px] transition-colors hover:bg-gray-100 ${
                value === option.value
                  ? "font-medium text-black"
                  : "text-gray-600"
              }`}
            >
              {option.label}

              {value === option.value && <Check size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
