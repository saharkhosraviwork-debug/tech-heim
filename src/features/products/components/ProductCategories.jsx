"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = [
  { id: "mobile", title: "Mobile", image: "/icon/product/mobile.svg" },
  { id: "laptop", title: "Laptop", image: "/icon/product/monitor.svg" },
  { id: "tablet", title: "Tablet", image: "/icon/product/tablet.svg" },
  { id: "audio", title: "Audio", image: "/icon/product/headphones.svg" },
  {
    id: "wearable",
    title: "Wearable",
    image: "/icon/product/watch-status.svg",
  },
  { id: "camera", title: "Camera", image: "/icon/product/camera.svg" },
  { id: "gaming", title: "Gaming", image: "/icon/product/game.svg" },
  { id: "network", title: "Network", image: "/icon/product/data.svg" },
  {
    id: "accessories",
    title: "Accessories",
    image: "/icon/product/devices.svg",
  },
];

export default function ProductCategories() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "laptop";

  function handleCategoryChange(categoryId) {
    const params = new URLSearchParams(searchParams.toString());

    params.set("category", categoryId);

    router.push(`/product?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <div className="overflow-x-auto overflow-y-hidden scrollbar-none md:overflow-visible">
      <div className="flex flex-nowrap items-center gap-9 md:w-full md:flex-wrap lg:gap-14">
        {categories.map((category) => {
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.id)}
              className={`relative flex shrink-0 cursor-pointer flex-col items-center gap-3
                after:absolute after:-bottom-1 after:left-0 after:h-[2px]
                after:w-full after:transition-all after:duration-300
                ${
                  activeCategory === category.id
                    ? "after:bg-blue-600"
                    : "text-blog"
                }`}
            >
              <img
                src={category.image}
                alt={category.title}
                className="h-[38px] w-[38px] object-contain"
              />

              <span className="text-[16px]">{category.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
