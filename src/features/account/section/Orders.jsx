"use client";

import { useState } from "react";

const filters = ["Current", "Delivered", "Canceled", "Returned"];

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState("Current");

  const orders = [];

  const filteredOrders = orders.filter(
    (order) => order.status === activeFilter.toLowerCase(),
  );

  return (
    <section className="min-w-0">
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Order History</h2>

        <p className="mt-1 text-[14px] text-blog">
          Track, return or purchase items
        </p>
      </div>

      <div className="mb-6 overflow-x-auto border-b border-gray-200">
        <div className="flex min-w-max gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer border-b-2 px-3 py-3 text-[13px] transition md:px-2 md:text-[12px] lg:px-3 lg:text-[14px] ${
                activeFilter === filter
                  ? "border-hover text-hover"
                  : "border-transparent text-gray-500 hover:text-hover"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center md:py-16">
          <img
            src="/image/order.svg"
            alt="No orders"
            className="mb-5 h-24 w-24 object-contain"
          />

          <p className="text-[15px] font-semibold text-gray-700">
            No {activeFilter.toLowerCase()} orders
          </p>

          <p className="mt-2 text-[13px] text-gray-500">
            You have not placed any orders yet
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-2 rounded-lg border border-gray-200 p-3 text-[13px] sm:flex-row sm:items-center sm:justify-between md:p-3"
            >
              <p>Order #{order.id}</p>
              <p>{order.status}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
