"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { filterData } from "@/constants/filterData";

export default function SelectedFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "laptop";
  const filters = filterData[category] || [];

  const selectedFilters = filters.flatMap((filter) =>
    filter.options
      .filter((option) => searchParams.getAll(filter.id).includes(option))
      .map((option) => ({
        id: filter.id,
        option,
      })),
  );

  function handleRemove(filterId, option) {
    const params = new URLSearchParams(searchParams.toString());

    const remaining = params.getAll(filterId).filter((item) => item !== option);

    params.delete(filterId);

    remaining.forEach((item) => params.append(filterId, item));

    router.push(`/product?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <div className="w-full overflow-x-auto overflow-y-hidden scrollbar-none">
      <div className="flex w-max flex-nowrap items-center gap-2 md:w-full md:flex-wrap">
        {selectedFilters.map((item) => (
          <div
            key={`${item.id}-${item.option}`}
            className="flex h-[40px] w-[82px] items-center justify-between gap-2 rounded-[8px] border border-black px-2 text-[11px] text-black md:h-[34px] md:w-[120px] md:text-[12px]"
          >
            <span className="truncate">{item.option}</span>

            <button
              type="button"
              onClick={() => handleRemove(item.id, item.option)}
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-black text-black hover:text-red-600"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
