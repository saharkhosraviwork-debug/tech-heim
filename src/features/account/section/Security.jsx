import { SquarePen, Phone, KeyRound } from "lucide-react";

export default function SecuritySetting() {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">
          Security settings
        </h2>

        <p className="mt-1 text-[14px] text-blog">
          Change password and phone number
        </p>
      </div>

      <div className="flex flex-col gap-x-5 sm:flex-row sm:flex-wrap">
        <div className="w-full max-w-[320px]">
          <div className="flex items-center gap-2 rounded-[8px] bg-input px-4">
            <KeyRound size={18} className="text-gray-700" />
            <input
              type="text"
              placeholder="Password"
              className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
            />

            <button type="button" className="cursor-pointer text-hover">
              <SquarePen size={19} />
            </button>
          </div>
        </div>

        <div className=" w-full max-w-[320px]">
          <div className="flex items-center gap-2 rounded-[8px] bg-input px-4">
            <Phone size={18} className="text-gray-700" />
            <input
              type="text"
              placeholder="Phone number"
              className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
            />

            <button
              type="button"
              className="cursor-pointer text-hover"
            >
              <SquarePen size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
