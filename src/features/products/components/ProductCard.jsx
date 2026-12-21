"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Star, ShoppingCart, Check } from "lucide-react";

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}) {
  const [showAdded, setShowAdded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!showAdded) return;

    const timer = setTimeout(() => {
      setShowAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [showAdded]);

  function handleAddToCart(event) {
    event.stopPropagation();

    onAddToCart?.(product);

    setShowAdded(true);
  }

  function handleFavoriteClick(event) {
    event.stopPropagation();
    onToggleFavorite?.();
  }

  return (
    <section
      onClick={() =>
        router.push(`/product/${product.category}/id=${product.id}`)
      }
      className="group relative h-[270px] w-full min-w-0 max-w-none cursor-pointer rounded-[8px] bg-white p-2 shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_18px_rgba(0,0,0,0.12)] md:h-[327px] md:max-w-[274px] md:p-3"
    >
      <div className="relative flex h-[120px] items-center justify-center md:h-[190px]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>

      <div
        className="mt-2 h-[1px] w-full"
        style={{
          background:
            "linear-gradient(to right, #0C68F44D 0%, #0C68F4 30%, #0C68F4 70%, #0C68F44D 100%)",
        }}
      />

      <h3 className="mt-3 truncate text-[15px] text-black">{product.name}</h3>

      <div className="absolute bottom-4 left-3 right-3 flex items-end justify-between transition-opacity duration-200 group-hover:hidden">
        <div className="flex flex-col">
          {product.originalPrice && (
            <span className="text-[12px] text-blog line-through md:text-[13px]">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}

          <span className="text-[14px] font-medium text-black md:text-[16px]">
            $
            {product.price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="flex items-center gap-1 text-blue">
          <Star size={17} fill="blue" strokeWidth={1} />
          <span className="text-[13px] font-semibold text-blue md:text-[15px]">
            {product.rating}
          </span>
        </div>
      </div>

      <div className="absolute bottom-4 left-3 right-3 hidden items-center justify-between gap-2 group-hover:flex">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-hover px-3 py-2 text-[13px] text-hover transition-colors hover:bg-blue-50"
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>

        <button
          type="button"
          onClick={handleFavoriteClick}
          className="flex h-11 w-11 cursor-pointer items-center justify-center text-blue"
        >
          <Heart
            size={22}
            strokeWidth={1.5}
            className={isFavorite ? "fill-red-600 text-red-600" : "text-blue"}
          />
        </button>
      </div>

      {showAdded && (
        <div className="absolute bottom-[62px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-[7px] bg-gray-900 px-3 py-2 text-[11px] text-white shadow-lg">
          <Check size={14} />
          Added to Cart
        </div>
      )}
    </section>
  );
}
