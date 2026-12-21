"use client";

import { useEffect, useState } from "react";
import { X, Check, BadgePercent } from "lucide-react";
import useCartStore from "@/stores/cart_store";

export default function ProductPurchase({ product, onAddToCart, onBuyNow }) {
  const [paymentType, setPaymentType] = useState("now");
  const [installmentPeriod, setInstallmentPeriod] = useState(3);
  const [showPayment, setShowPayment] = useState(false);
  const [showAdded, setShowAdded] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);
  const appliedDiscount = useCartStore((state) => state.appliedDiscount);

  const periods = [3, 6, 12, 18];

  const installmentPrice = product.price / installmentPeriod;

  useEffect(() => {
    if (!showAdded) return;

    const timer = setTimeout(() => {
      setShowAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [showAdded]);

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      addToCart(product);
    }

    setShowAdded(true);
  };

  const paymentContent = (
    <>
      <div className="flex flex-col gap-3">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            name="payment"
            checked={paymentType === "now"}
            onChange={() => setPaymentType("now")}
            className="h-5 w-5 cursor-pointer accent-hover"
          />

          <span
            className={`text-[15px] ${
              paymentType === "now" ? "text-black" : "text-gray-400"
            }`}
          >
            Pay Now
          </span>
        </label>

        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            name="payment"
            checked={paymentType === "installments"}
            onChange={() => setPaymentType("installments")}
            className="h-5 w-5 cursor-pointer accent-hover"
          />

          <span
            className={`text-[15px] ${
              paymentType === "installments" ? "text-black" : "text-gray-400"
            }`}
          >
            Buy in installments
          </span>
        </label>
      </div>

      <div className="mb-6 mt-1">
        <p className="mb-4 ml-7 text-[12px] text-gray-600">
          Choose your installments period
        </p>

        <div className="grid grid-cols-4 gap-2">
          {periods.map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setInstallmentPeriod(period)}
              className={`flex h-[60px] w-full cursor-pointer flex-col items-center justify-center rounded-[8px] border ${
                installmentPeriod === period
                  ? "border-hover bg-blue-50 text-hover"
                  : "border-gray-200 text-gray-400"
              }`}
            >
              <span className="text-[18px] font-semibold">{period}</span>
              <span className="text-[14px]">Month</span>
            </button>
          ))}
        </div>

        <div className="mt-4">
          <span className="text-[16px] font-bold text-blog">
            ${installmentPrice.toFixed(2)}
          </span>

          <span className="ml-1 text-[14px] text-gray-500">/ Month</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => onBuyNow?.(product)}
          className="w-full cursor-pointer rounded-[8px] bg-hover py-2.5 text-[15px] text-white"
        >
          Buy Now
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full cursor-pointer rounded-[8px] border border-hover py-2.5 text-[15px] text-hover"
        >
          Add to Cart
        </button>

        {showAdded && (
          <div className="flex items-center justify-center gap-2 rounded-[8px] bg-green-50 py-2 text-[13px] text-green-700">
            <Check size={16} />
            Added to Cart successfully!
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      <section className="hidden w-full rounded-[8px] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.07)] md:block">
        <div className="mb-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[22px] font-bold text-black">
              ${product.price.toFixed(2)}
            </h2>

            {appliedDiscount && (
              <div className="flex items-center gap-1 px-2 py-1 text-button">
                <BadgePercent size={20} />

                <span className="text-[18px] font-semibold">
                  {appliedDiscount.type === "percentage"
                    ? `-${appliedDiscount.discount}%`
                    : `-$${appliedDiscount.discount}`}
                </span>
              </div>
            )}
          </div>

          {product.originalPrice && (
            <p className="mt-1 text-[14px] text-gray-400 line-through">
              Last Price ${product.originalPrice.toFixed(2)}
            </p>
          )}
        </div>

        {paymentContent}
      </section>

      <div className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-between gap-3 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] md:hidden">
        <button
          type="button"
          onClick={() => setShowPayment(true)}
          className="rounded-[8px] bg-hover px-4 py-3 text-[12px] text-white"
        >
          View payment options
        </button>

        <div className="text-right">
          {product.originalPrice && (
            <p className="text-[14px] text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </p>
          )}

          <p className="text-[18px] font-bold text-black">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>

      {showPayment && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 md:hidden"
          onClick={() => setShowPayment(false)}
        >
          <div
            className="w-full rounded-t-[20px] bg-white px-5 pb-8 pt-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-[18px] font-semibold text-black">
                Payment options
              </h2>

              <button
                type="button"
                onClick={() => setShowPayment(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            {paymentContent}
          </div>
        </div>
      )}
    </>
  );
}
