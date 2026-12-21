"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import useCartStore from "@/stores/cart_store";

const discountCodes = [
  {
    code: "WELCOME10",
    discount: 10,
    description: "Get 10% off your first order.",
  },
  {
    code: "TECH20",
    discount: 20,
    description: "Get 20% off selected products.",
  },
];

export default function Discounts() {
  const [discountCode, setDiscountCode] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const applyDiscount = useCartStore((state) => state.applyDiscount);
  const removeDiscount = useCartStore((state) => state.removeDiscount);

  const handleApplyCode = () => {
    const enteredCode = discountCode.trim().toUpperCase();

    const foundCode = discountCodes.find((item) => item.code === enteredCode);

    if (foundCode) {
      applyDiscount(foundCode);

      setMessage("Your discount code has been applied successfully!");
      setIsSuccess(true);
    } else {
      removeDiscount();

      setMessage("Invalid discount code. Please try again.");
      setIsSuccess(false);
    }
  };

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">
          Discounts & Voucher
        </h2>

        <p className="mt-1 text-[14px] text-blog">
          Add discount code to apply a discount in your purchase
        </p>
      </div>

      <div className="w-full max-w-[320px]">
        <div className="flex items-center gap-2 rounded-[8px] bg-input px-4">
          <input
            type="text"
            placeholder="Enter discount code"
            value={discountCode}
            onChange={(e) => {
              setDiscountCode(e.target.value);
              setMessage("");
              setIsSuccess(false);
              removeDiscount();
            }}
            className="h-14 min-w-0 flex-1 text-[14px] text-gray-700 outline-none"
          />

          <button
            type="button"
            onClick={handleApplyCode}
            className="cursor-pointer text-[14px] font-semibold text-hover"
          >
            Apply
          </button>
        </div>

        {message && (
          <p
            className={`mt-2 text-[13px] ${
              isSuccess ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <div className="mt-4 flex cursor-pointer items-center gap-2 text-[14px] text-blog">
          <h2>Where can I find the discount code?</h2>
          <ChevronDown size={22} />
        </div>
      </div>
    </section>
  );
}
