"use client";

import { useState } from "react";
import { Mail, Truck, Smartphone, Radar } from "lucide-react";

const notificationItems = [
  {
    title: "Emails",
    description:
      "We write emails to let you know what's important, like: new order, confirmations",
    icon: Mail,
    key: "emails",
  },
  {
    title: "Order Delivered",
    description: "You will be noticed once the order is delivered",
    icon: Truck,
    key: "orderDelivered",
  },
  {
    title: "Push to your Device",
    description:
      "Receive notifications about your order status, promotions and other updates",
    icon: Smartphone,
    key: "pushNotifications",
  },
  {
    title: "Product's availability",
    description: "You will be noticed when product gets available",
    icon: Radar,
    key: "productAvailability",
  },
];

export default function Notification() {
  const [settings, setSettings] = useState({
    emails: true,
    orderDelivered: true,
    pushNotifications: true,
    productAvailability: true,
  });

  function toggleSetting(key) {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  }

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Notification</h2>

        <p className="mt-1 text-[14px] text-blog">
          Manage your notification settings
        </p>
      </div>

      <div className="grid max-w-[650px] grid-cols-1 gap-x-6 gap-y-7 lg:grid-cols-2">
        {notificationItems.map((item) => {
          const Icon = item.icon;
          const isEnabled = settings[item.key];

          return (
            <div
              key={item.key}
              className="flex w-full items-start justify-between gap-4 border-b border-gray-100 pb-5"
            >
              <div className="flex min-w-0 items-start gap-3">
                <Icon size={20} className="mt-0.5 shrink-0 text-black" />

                <div className="min-w-0">
                  <h3 className="text-[14px] text-black">{item.title}</h3>

                  <p className="mt-1 text-[13px] leading-[20px] text-blog">
                    {item.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label={`Toggle ${item.title}`}
                aria-pressed={isEnabled}
                onClick={() => toggleSetting(item.key)}
                className={`relative mt-0.5 h-[25px] w-[55px] shrink-0 cursor-pointer rounded-full ${
                  isEnabled ? "bg-hover" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-[3px] h-[19px] w-[19px] rounded-full bg-white transition-all ${
                    isEnabled ? "left-[33px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
