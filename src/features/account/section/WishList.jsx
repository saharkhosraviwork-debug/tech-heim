"use client";

import { Trash2, ShoppingCart } from "lucide-react";
import useFavoritesStore from "@/stores/favorites_store";
import useCartStore from "@/stores/cart_store";

export default function WishList() {
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Wish list</h2>

        <p className="mt-1 text-[14px] text-blog">
          See your favorites list here
        </p>
      </div>

      {favorites.length === 0 ? (
        <p className="py-8 text-center text-[14px] text-blog">
          Your wish list is empty.
        </p>
      ) : (
        <>
          {/* Mobile and Tablet */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="flex min-w-0 gap-3 rounded-[8px] bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.07)]"
              >
                <div className="flex w-[38%] shrink-0 items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-[125px] w-full object-contain sm:h-[145px]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="line-clamp-2 text-[13px] font-medium text-black">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[12px] text-blog">Color:</span>

                    <div className="flex flex-wrap gap-1.5">
                      {product.color?.map((color, index) => (
                        <span
                          key={`${color}-${index}`}
                          className="h-4 w-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-[14px] font-semibold text-black">
                    ${Number(product.price).toLocaleString("en-US")}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex cursor-pointer items-center gap-1 rounded-[6px] border border-hover px-3 py-2 text-[11px] text-hover transition md:px-2"
                    >
                      <ShoppingCart size={14} />
                      Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(product)}
                      aria-label="Remove from wishlist"
                      className="flex cursor-pointer items-center gap-1 text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop */}
          <div className="hidden flex-wrap gap-5 lg:flex">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="relative h-[290px] w-full max-w-[260px] rounded-[8px] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.07)]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[150px] w-full object-contain"
                />

                <div
                  className="mt-2 h-[1px] w-full"
                  style={{
                    background:
                      "linear-gradient(to right, #0C68F44D 0%, #0C68F4 30%, #0C68F4 70%, #0C68F44D 100%)",
                  }}
                />

                <h3 className="mt-3 truncate text-[14px] text-black">
                  {product.name}
                </h3>

                <button
                  type="button"
                  onClick={() => toggleFavorite(product)}
                  className="absolute right-4 bottom-7 cursor-pointer text-gray-500 hover:text-red-600"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={19} />
                </button>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="mt-7 flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-hover px-3 py-2 text-[13px] text-hover transition-colors hover:opacity-90"
                >
                  <ShoppingCart size={17} />
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
