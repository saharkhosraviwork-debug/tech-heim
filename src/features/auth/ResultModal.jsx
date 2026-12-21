"use client";

import { Check, X } from "lucide-react";
import Modal from "@/components/ui/Modal";

export default function ResultModal({ isOpen, onClose, type = "success" }) {
  const isSuccess = type === "success";

  return (
    <Modal isOpen={isOpen} onClose={onClose} width="max-w-[380px]">
      <div className="flex flex-col items-center py-1 text-center">
        <div
          className={`mb-5 flex h-22 w-22 items-center justify-center rounded-full shadow-2xl ${
            isSuccess ? "bg-white" : "bg-white shadow-2xl"
          }`}
        >
          {isSuccess ? (
            <Check size={40} strokeWidth={3} className="text-green-600" />
          ) : (
            <X size={40} strokeWidth={3} className="text-red-600" />
          )}
        </div>

        <h2 className="mb-3 text-[22px] font-semibold text-black">
          {isSuccess ? "Well done" : "Oops. "}
        </h2>

        <p className="mb-6 text-[15px] leading-6 text-gray-500">
          {isSuccess
            ? "Congratulation your account has been successfully created."
            : "Unfortunately, there was a problem during creating your account. try again later."}
        </p>
      </div>
    </Modal>
  );
}
