"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function TechnicalDetails({ product }) {
  const [showMore, setShowMore] = useState(false);
  const [activeTab, setActiveTab] = useState("technical-details");

  const details = product?.technicalDetails || [];

  const visibleDetails = showMore ? details : details.slice(0, 5);

  const tabs = [
    { id: "technical-details", title: "Technical Details" },
    { id: "similar-products", title: "Similar Products" },
    { id: "comments", title: "Comments" },
  ];

  const handleTabClick = (id) => {
    setActiveTab(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="mt-8 w-full scroll-mt-24 md:w-[60%]">
      <div className="flex items-center gap-5 border-b border-gray-200 lg:gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={`cursor-pointer whitespace-nowrap pb-3 text-[12px] transition-colors lg:text-[15px] ${
              activeTab === tab.id
                ? "border-b-2 border-hover font-medium text-hover"
                : "text-gray-500 hover:text-hover"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div id="technical-details" className="scroll-mt-24">
        <h2 className="mb-4 mt-5 text-[14px] font-semibold text-gray-700 lg:text-[16px]">
          Technical Details
        </h2>

        <div>
          {visibleDetails.map((item, index) => (
            <div
              key={index}
              className={`flex justify-between gap-4 rounded-[8px] px-4 py-3 text-[12px] lg:text-[13px] ${
                index % 2 === 0 ? "bg-gray-50" : "bg-white"
              }`}
            >
              <span className="shrink-0 text-gray-500">{item.title}</span>

              <span className="text-right text-black">{item.value}</span>
            </div>
          ))}
        </div>

        {details.length > 5 && (
          <button
            type="button"
            onClick={() => setShowMore(!showMore)}
            className="mt-3 flex cursor-pointer items-center gap-2 text-[13px] text-hover"
          >
            {showMore ? "Show Less" : "Show More"}

            {showMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        )}
      </div>
    </section>
  );
}
