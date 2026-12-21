"use client";

import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  Van,
  BadgeCheck,
  ShoppingCart,
} from "lucide-react";

import useCartStore from "@/stores/cart_store";
import Overlay from "@/components/common/Overlay";

export default function CartButton() {
  const cartItems = useCartStore((state) => state.cartItems);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const formatPrice = (price) =>
    price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="group relative">
      <Link
        href="/checkout/cart"
        aria-label="Shopping cart"
        className="relative  flex cursor-pointer items-center"
      >
        <img src="/icon/bag.svg" alt="Shopping cart" className="h-5 w-5" />

        {totalQuantity > 0 && (
          <span className="absolute -right-2 -bottom-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-hover px-1 text-[12px] text-white">
            {totalQuantity}
          </span>
        )}
      </Link>

      {/* Overlay */}
      <div
        className="
          invisible pointer-events-none fixed inset-0 z-40
          opacity-0 transition-opacity duration-200
          group-hover:visible group-hover:opacity-100
          group-focus-within:visible group-focus-within:opacity-100
        "
      >
        <Overlay />
      </div>

      <div
        className="
          invisible absolute right-0 top-full z-50
          w-[410px] translate-y-2 opacity-0
          transition-all duration-200
          group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
          group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100
        "
      >
        <div className="mt-8 flex h-[570px] flex-col overflow-hidden rounded-b-[8px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          <div className="flex items-center justify-between px-5 py-3">
            <h3 className="text-[17px] font-semibold text-black">
              {totalQuantity} items
            </h3>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-[14px] text-gray-500">Your cart is empty.</p>
            </div>
          ) : (
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 cart-scrollbar">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex min-h-[125px] items-center gap-3 rounded-[8px] bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.07)]"
                >
                  <div className="flex h-[115px] w-[125px] shrink-0 items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full scale-120 object-contain"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                    <div>
                      <h4 className="line-clamp-2 text-[13px] font-semibold leading-5 text-black">
                        {item.name}
                      </h4>

                      <p className="mt-1 text-[12px] text-gray-500">
                        {item.selectedColor || "Default"}
                      </p>

                      <div className="mt-1 flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                          <Van size={16} className="text-hover" />
                          <span className="text-[10px] font-semibold text-blog">
                            Free Delivery
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <BadgeCheck size={16} className="text-hover" />
                          <span className="text-[10px] font-semibold text-blog">
                            Guaranteed
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="mt-2 text-[12px] font-semibold text-blog">
                        ${formatPrice(item.price * item.quantity)}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label="Remove product"
                          onClick={() => removeFromCart(item.id)}
                          className="ml-1 flex cursor-pointer items-center justify-center text-red-500 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>

                        <div className="flex flex-row-reverse items-center gap-2 border-b border-black p-1">
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => increaseQuantity(item.id)}
                            className="flex cursor-pointer items-center justify-center text-black transition-colors hover:text-hover"
                          >
                            <Plus size={15} />
                          </button>

                          <span className="min-w-[14px] text-center text-[14px] text-blog">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex cursor-pointer items-center justify-center text-black transition-colors hover:text-hover"
                          >
                            <Minus size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4">
            <div className="flex flex-col items-start justify-between">
              <span className="text-[14px] text-blog">Grand Total</span>

              <span className="text-[14px] font-bold text-black">
                ${formatPrice(grandTotal)}
              </span>
            </div>

            <Link
              href="/checkout/cart"
              aria-disabled={cartItems.length === 0}
              className={`
                flex h-[42px] w-[65%] items-center justify-center gap-3
                rounded-[8px] bg-hover text-[14px] text-white
                transition hover:opacity-90
                ${cartItems.length === 0 ? "pointer-events-none opacity-50" : ""}
              `}
            >
              Proceed to Cart
              <ShoppingCart size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
