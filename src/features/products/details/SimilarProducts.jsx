"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { productsData } from "@/constants/ProductData";
import ProductCard from "../components/ProductCard";
import useFavoritesStore from "@/stores/favorites_store";

export default function SimilarProducts({ product, onAddToCart }) {
  const [startIndex, setStartIndex] = useState(0);

  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const currentCategory = product?.category || "laptop";

  const similarProducts = productsData.filter(
    (item) => item.category === currentCategory && item.id !== product?.id,
  );

  const visibleProducts = similarProducts.slice(startIndex, startIndex + 4);

  const handleNext = () => {
    setStartIndex((prev) =>
      prev >= similarProducts.length - 4 ? 0 : prev + 1,
    );
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? similarProducts.length - 4 : prev - 1,
    );
  };

  return (
    <section className="mt-10">
      <h2 className="mb-5 text-[20px] font-semibold text-black">
        Similar Products
      </h2>

      <div className="relative">
        <div className="flex gap-3 overflow-x-auto scrollbar-none md:hidden">
          {similarProducts.map((item) => (
            <div key={item.id} className="w-[48%] shrink-0">
              <ProductCard
                product={item}
                isFavorite={favorites.some((fav) => fav.id === item.id)}
                onToggleFavorite={() => toggleFavorite(item)}
                onAddToCart={() => onAddToCart?.(item)}
              />
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={handlePrev}
            disabled={similarProducts.length <= 4}
            className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gray-400 text-white shadow-sm disabled:opacity-40"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="grid grid-cols-4 gap-4">
            {visibleProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isFavorite={favorites.some((fav) => fav.id === item.id)}
                onToggleFavorite={() => toggleFavorite(item)}
                onAddToCart={() => onAddToCart?.(item)}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={similarProducts.length <= 4}
            className="absolute right-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gray-400 text-white shadow-sm disabled:opacity-40"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
