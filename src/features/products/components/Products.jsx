"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, PackageOpen } from "lucide-react";

import Breadcrumb from "@/components/common/Breadcrumb";
import ProductCategories from "./ProductCategories";
import ProductFilters from "./filters/ProductFilters";
import ProductCards from "./ProductCard";
import SelectedFilters from "./SelectedFilters";
import SortBy from "./SortBy";
import ProductBanners from "@/app/(shop)/product/ProductBanners";

import { productsData } from "@/constants/ProductData";
import { filterData } from "@/constants/filterData";

import useFavoritesStore from "@/stores/favorites_store";
import useCartStore from "@/stores/cart_store";

function normalizeValue(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace("nvida", "nvidia")
    .replace("intel", "")
    .replace("amd", "");
}

// بررسی اندازه صفحه نمایش
function matchScreenSize(productSize, selectedRange) {
  const size = parseFloat(productSize);

  if (Number.isNaN(size)) return false;

  const range = selectedRange.split("-").map(Number);

  if (range.length !== 2 || range.some(Number.isNaN)) {
    return false;
  }

  return size >= range[0] && size <= range[1];
}

// بررسی هر فیلتر
function matchesFilter(product, filterId, selectedOption) {
  switch (filterId) {
    case "brand":
      return normalizeValue(product.brand) === normalizeValue(selectedOption);

    case "ram":
      return normalizeValue(product.ram) === normalizeValue(selectedOption);

    case "screensize":
      return matchScreenSize(product.ScreenSize, selectedOption);

    case "processor":
      return (
        normalizeValue(product.CPUModel) === normalizeValue(selectedOption)
      );

    case "gpuBrand":
      return (
        normalizeValue(product.gpuBrand) === normalizeValue(selectedOption)
      );

    case "drivesize":
      return (
        normalizeValue(product.HardDiskSize) === normalizeValue(selectedOption)
      );

    default:
      return true;
  }
}

export default function Products() {
  const searchParams = useSearchParams();
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const addToCart = useCartStore((state) => state.addToCart);
  const [showFilters, setShowFilters] = useState(false);
  const [sortType, setSortType] = useState("featured");
  const activeCategory = searchParams.get("category") || "laptop";
  const filters = filterData[activeCategory] || [];

  const categoryProducts = useMemo(() => {
    return productsData.filter(
      (product) => product.category === activeCategory,
    );
  }, [activeCategory]);

  // اعمال فیلترها و مرتب‌سازی
  const filteredProducts = useMemo(() => {
    const result = categoryProducts.filter((product) => {
      return filters.every((filter) => {
        const selectedOptions = searchParams.getAll(filter.id);

        if (selectedOptions.length === 0) return true;

        return selectedOptions.some((option) =>
          matchesFilter(product, filter.id, option),
        );
      });
    });

    switch (sortType) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;

      case "featured":
      default:
        break;
    }

    return result;
  }, [categoryProducts, filters, searchParams, sortType]);

  return (
    <div>
      <div className="mt-7">
        <Breadcrumb items={[{ label: "Products" }]} />
      </div>

      <div className="mt-8 flex justify-center lg:mt-12">
        <ProductCategories />
      </div>

      <div className="mt-8 flex justify-start lg:mt-12">
        <SelectedFilters />
      </div>

      {showFilters ? (
        <div className="fixed inset-0 z-50 w-screen overflow-y-auto bg-white px-3 py-6 md:hidden">
          <button
            type="button"
            onClick={() => setShowFilters(false)}
            aria-label="Close filters"
            className="absolute right-2 top-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-gray-300"
          >
            <X size={16} />
          </button>

          <ProductFilters />
        </div>
      ) : (
        <div className="mt-8 flex flex-row items-start gap-3 md:gap-5 lg:mt-12 lg:gap-10">
          <div className="hidden w-[150px] shrink-0 md:block lg:w-[270px]">
            <ProductFilters />
          </div>

          {/* Products */}
          <div className="min-w-0 flex-1">
            <div className="mr-0 flex items-center justify-end gap-3 md:mr-6">
              <button
                type="button"
                onClick={() => setShowFilters(true)}
                className="flex h-[35px] w-[145px] cursor-pointer items-center gap-3 rounded-[8px] bg-white px-2 text-[14px] text-black shadow-[0_2px_12px_rgba(0,0,0,0.07)] outline-none md:hidden"
              >
                <SlidersHorizontal size={17} />
                Filter
              </button>

              <SortBy value={sortType} onChange={setSortType} />
            </div>

            {filteredProducts.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-5">
               {filteredProducts.map((product, index) => (
  <div key={product.id} className="contents">
    <ProductCards
      product={product}
      isFavorite={favorites.some(
        (item) => item.id === product.id,
      )}
      onToggleFavorite={() => toggleFavorite(product)}
      onAddToCart={() => addToCart(product)}
    />

    {index === 8 && filteredProducts.length > 9 && (
      <ProductBanners />
    )}
  </div>
))}
              </div>
            ) : (
              <div className="mt-10 flex min-h-[250px] items-center justify-center flex-col gap-4 text-gray-300">
                <PackageOpen size={100} strokeWidth={1}/>
                <p className="text-center text-[16px] text-gray-500">
                  There are no products in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
