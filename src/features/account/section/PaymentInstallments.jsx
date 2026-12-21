"use client";

import { useEffect, useState } from "react";
import { SquarePen, MoveRight } from "lucide-react";
import Modal from "@/components/ui/Modal";

export default function PaymentInstallments() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [newCardNumber, setNewCardNumber] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      setCardNumber(localStorage.getItem("paymentCardNumber") || "");
      setPaypalEmail(localStorage.getItem("paypalEmail") || "");
    } catch {
      setCardNumber("");
      setPaypalEmail("");
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    localStorage.setItem("paymentCardNumber", cardNumber);
  }, [cardNumber, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;

    localStorage.setItem("paypalEmail", paypalEmail);
  }, [paypalEmail, isHydrated]);

  function formatCardNumber(value) {
    return value
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function openModal() {
    setNewCardNumber(cardNumber);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setNewCardNumber("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanCardNumber = newCardNumber.replace(/\s/g, "");

    if (!/^\d{12,19}$/.test(cleanCardNumber)) {
      alert("Please enter a valid card number.");
      return;
    }

    setCardNumber(cleanCardNumber);
    closeModal();
  }

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Cards</h2>

        <p className="mt-1 text-[14px] text-blog">Manage payment methods</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex w-full max-w-[340px] items-center gap-2 rounded-[8px] bg-input px-4">
            <input
              type="text"
              value={cardNumber ? formatCardNumber(cardNumber) : ""}
              placeholder="Credit or Debit card number"
              readOnly
              className="h-14 min-w-0 flex-1 text-[13px] text-gray-700 outline-none md:h-12 md:text-[12px] lg:h-14 lg:text-[14px]"
            />

            <button
              type="button"
              onClick={openModal}
              aria-label="Edit card number"
              className="shrink-0 cursor-pointer text-hover"
            >
              <SquarePen size={19} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <img
              src="/image/landing/footer/american.svg"
              alt="American Express"
              className="h-9 w-9"
            />

            <img
              src="/image/landing/footer/circle.svg"
              alt="Mastercard"
              className="h-10 w-10"
            />

            <img
              src="/image/landing/footer/visa.svg"
              alt="Visa"
              className="h-8 w-8"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex w-full max-w-[340px] items-center gap-2 rounded-[8px] bg-input px-4">
            <input
              type="email"
              value={paypalEmail}
              onChange={(event) => setPaypalEmail(event.target.value)}
              placeholder="PayPal"
              className="h-14 min-w-0 flex-1 text-[13px] text-gray-700 outline-none md:h-12 md:text-[12px] lg:h-14 lg:text-[14px]"
            />

            <button
              type="button"
              onClick={() => setPaypalEmail("")}
              aria-label="Clear PayPal email"
              className="shrink-0 cursor-pointer text-hover"
            >
              <SquarePen size={19} />
            </button>
          </div>

          <img
            src="/image/landing/footer/paypol.svg"
            alt="PayPal"
            className="h-9 w-9"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <h2 className="text-[16px] font-semibold text-black">Instalments</h2>

        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 text-[13px] text-hover"
        >
          Manage your instalment
          <MoveRight size={17} />
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} width="max-w-[400px]">
        <form onSubmit={handleSubmit}>
          <h3 className="mb-5 text-[16px] font-semibold text-blue">
            Add your card number
          </h3>

          <label className="mb-2 block text-[13px] text-gray-600">
            Card number
          </label>

          <input
            type="text"
            inputMode="numeric"
            value={newCardNumber}
            onChange={(event) => {
              const value = event.target.value.replace(/\D/g, "").slice(0, 19);

              setNewCardNumber(value);
            }}
            placeholder="Enter card number"
            className="h-12 w-full rounded-[8px] border border-gray-300 px-3 text-[14px] outline-none focus:border-hover"
          />

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="cursor-pointer rounded-[8px] border border-hover px-6 py-2.5 text-[13px] text-gray-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="cursor-pointer rounded-[8px] bg-hover px-8 py-2.5 text-[13px] text-white"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
