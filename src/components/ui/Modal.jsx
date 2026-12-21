"use client";

import { useEffect } from "react";
import { CircleX } from "lucide-react";

export default function Modal({
  isOpen,
  onClose,
  children,
  width = "max-w-[440px]",
}) {
  // جلوگیری از اسکرول صفحه هنگام باز بودن مودال
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 md:p-2"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          relative h-dvh w-full overflow-y-auto bg-white p-5
          md:top-5 md:h-auto md:max-h-[90vh] md:rounded-[8px]
          ${width}
        `}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 cursor-pointer"
        >
          <CircleX size={20} />
        </button>

        {children}
      </div>
    </div>
  );
}
