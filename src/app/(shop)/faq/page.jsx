"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";
let faqData = [
  {
    id: 1,
    question:
      "Can I purchase products from Tech Heim using installment payments?",
    answer:
      "Yes, Tech Heim offers the option to purchase products using both cash and installment payments. This allows you to choose the payment method that suits your needs and budget.",
  },
  {
    id: 2,
    question: "How can I engage with the magazine content on Tech Heim?",
    answer:
      "You can actively engage with the magazine content by leaving comments and participating in the question-and-answer section. Feel free to share your thoughts, ask questions, and interact with fellow tech enthusiasts in the community.",
  },
  {
    id: 3,
    question: "Does Tech Heim offer a warranty on its products?",
    answer:
      "Yes, Tech Heim provides a warranty on all eligible products. The specific warranty details may vary depending on the manufacturer and product category. Please refer to the product description or contact our customer support for more information.",
  },
  {
    id: 4,
    question: "Is Tech Heim a secure platform for online shopping?",
    answer:
      "Yes, Tech Heim provides a warranty on all eligible products. The specific warranty details may vary depending on the manufacturer and product category. Please refer to the product description or contact our customer support for more information.",
  },
  {
    id: 5,
    question:
      "How can I get assistance with my purchase or any other inquiries?",
    answer:
      "Yes, Tech Heim provides a warranty on all eligible products. The specific warranty details may vary depending on the manufacturer and product category. Please refer to the product description or contact our customer support for more information.",
  },
];

let contents = [
  { title: "General", id: "general" },
  { title: "Trusts & Safety", id: "trusts" },
  { title: "Services", id: "services" },
  { title: "Billing", id: "billing" },
];

export default function FAQ() {
  const [openQuestions, setOpenQuestions] = useState(
    faqData.map((item) => item.id),
  );

  const [activeCategory, setActiveCategory] = useState("general");

  const toggleQuestion = (id) => {
    setOpenQuestions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
      <div className="py-5">
        <Breadcrumb items={[{ label: "FAQs" }]} />
      </div>

      <div className="mx-auto max-w-[900px]">
        <img
          src="/image/faq/pic-faq.png"
          alt="Tech Heim team working together"
          className="h-[220px] w-full rounded-[8px] object-contain sm:h-[280px] lg:h-[350px]"
        />
      </div>

      <section className="mt-8 flex w-full flex-col gap-6 md:flex-row">
        <div className="w-full md:ml-35 md:w-[170px] lg:w-[200px]">
          <h2 className="mb-5 text-[15px] font-semibold text-black sm:text-[17px]">
            Table of Contents
          </h2>

          <nav className="flex flex-col flex-wrap gap-x-5 gap-y-3 md:flex-col md:gap-4">
            {contents.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCategory(item.id)}
                className={`text-left text-[13px] transition-colors sm:text-[14px] cursor-pointer ${
                  activeCategory === item.id
                    ? "text-hover"
                    : "text-blog hover:text-hover"
                }`}
              >
                {item.title}
              </button>
            ))}
          </nav>
        </div>

        <section className="w-full min-w-0 md:w-[600px]">
          {activeCategory === "general" &&
            faqData.map((item) => {
              const isOpen = openQuestions.includes(item.id);

              return (
                <div
                  key={item.id}
                  id={
                    item.id === 1
                      ? "installment"
                      : item.id === 2
                        ? "magazine"
                        : item.id === 3
                          ? "warranty"
                          : item.id === 4
                            ? "security"
                            : "support"
                  }
                  className="border-b border-gray-300 py-4"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span className="text-[14px] font-medium text-hover sm:text-[18px]">
                      {item.question}
                    </span>

                    <span className="mt-1 cursor-pointer text-hover">
                      {isOpen ? (
                        <ChevronUp size={20} strokeWidth={1.8} />
                      ) : (
                        <ChevronDown size={20} strokeWidth={1.8} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-6 text-[12px] leading-6 text-gray-500 sm:text-[14px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
        </section>
      </section>
    </main>
  );
}
