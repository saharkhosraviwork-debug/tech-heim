"use client";

import { useState } from "react";
import {
  ChevronRight,
  Star,
  Store,
  BadgeCheck,
  Van,
  Check,
} from "lucide-react";

export default function ProductInfo({ product }) {
  const [selectedColor, setSelectedColor] = useState(product.color?.[0]);

  return (
    <section className="w-full">
      <h1 className="text-[15px] lg:text-[20px]  font-semibold leading-8">
        {product.name}
      </h1>

      <div className="flex items-center gap-5 mt-2">
        <div className="flex items-center justify-center gap-0.5  p-[2px] bg-box-shop w-[55px] h-[8px] lg:w-[46px] h-[26px] rounded-[4px] ">
          <Star size={16} fill="white" stroke="white" strokeWidth={1} />
          <span className="text-[13px]  lg:text-[15px] text-white">
            {product.rating}
          </span>
        </div>
        <div className="text-blog text-[13px] lg:text-[16px] font-semibold border-l border-blog ">
          <h5 className="ml-4">sold 125</h5>
        </div>
      </div>

      <div className="mt-7 flex items-center gap-3 lg:gap-7">
        <div className="flex items-center gap-1">
          <Store size={20} className="text-hover" />
          <span className="text-[10px] lg:text-[12px]  text-blog font-semibold">
            In Stock
          </span>
        </div>
        <div className="flex items-center gap-1">
          <BadgeCheck size={20} className="text-hover" />
          <span className="text-[10px] lg:text-[12px] text-blog font-semibold">
            Guaranteed
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Van size={20} className="text-hover" />
          <span className="text-[10px] lg:text-[12px] text-blog font-semibold">
            Free Delivery
          </span>
        </div>
      </div>

      {product.color && (
        <div className="mt-7 flex  gap-16">
          <p className="mb-3 text-[14px] lg:text-[16px]">Select color</p>

          <div className="flex gap-3">
            {product.color.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(color)}
                style={{ backgroundColor: color }}
                className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                  selectedColor === color
                    ? "border-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedColor === color && (
                  <Check size={15} strokeWidth={3} className="text-white" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 w-[260px]">
        {product.brand && (
          <div className="flex items-center justify-between text-[14px] lg:text-[15px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-blog"></span>
              <span className="text-blog">Brand</span>
            </div>
            <span className="w-[100px] text-start text-black">
              {product.brand}
            </span>
          </div>
        )}

        {product.ModelName && (
          <div className="flex items-center justify-between text-[14px] lg:text-[15px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-blog"></span>
              <span className="text-blog">Model Name</span>
            </div>
            <span className="w-[100px] text-start text-black">
              {product.ModelName}
            </span>
          </div>
        )}

        {product.ScreenSize && (
          <div className="flex items-center justify-between text-[14px] lg:text-[15px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-blog"></span>
              <span className="text-blog">Screen Size</span>
            </div>
            <span className="w-[100px] text-start text-black">
              {product.ScreenSize}
            </span>
          </div>
        )}

        {product.HardDiskSize && (
          <div className="flex items-center justify-between text-[14px] lg:text-[15px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-blog"></span>
              <span className="text-blog">Hard Disk Size</span>
            </div>
            <span className="w-[100px] text-start text-black">
              {product.HardDiskSize}
            </span>
          </div>
        )}

        {product.CPUModel && (
          <div className="flex items-center justify-between text-[14px] lg:text-[15px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="h-[5px] w-[5px] rounded-full bg-blog"></span>
              <span className="text-blog">CPU Model</span>
            </div>
            <span className="w-[100px] text-start text-black">
              {product.CPUModel}
            </span>
          </div>
        )}

        <div className="flex cursor-pointer items-center gap-2 text-[13px] lg:text-[15px] font-medium text-hover">
          <h3>Show More</h3>
          <ChevronRight size={15} />
        </div>
      </div>
    </section>
  );
}
