import {
  UserRound,
  UserRoundPen,
  CircleDollarSign,
  ShoppingBasket,
  Heart,
  Gift,
  ShieldCheck,
  Bell,
  MessageCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { title: "Personal Data", icon: UserRoundPen },
  { title: "Payment & Installments", icon: CircleDollarSign },
  { title: "Orders", icon: ShoppingBasket },
  { title: "Wish list", icon: Heart },
  { title: "Discounts", icon: Gift },
  { title: "Security & access", icon: ShieldCheck },
  { title: "Notification", icon: Bell },
  { title: "Contact Us", icon: MessageCircle },
];

export default function AccountSlider({
  activeSection,
  onSectionChange,
  user,
  onLogout,
}) {
  return (
    <section className="h-fit w-full rounded-[8px] bg-account py-3 md:w-[210px] lg:w-[280px]">
      <div className="mb-2 flex items-center gap-3 px-3 md:gap-2">
        <div className="shrink-0 rounded-full border-2 border-gray-300">
          <UserRound
            size={38}
            className="text-gray-400 md:h-[34px] md:w-[34px] lg:h-[42px] lg:w-[42px]"
          />
        </div>

        <p className="truncate text-[16px] font-semibold text-blue md:text-[14px] lg:text-[18px]">
          {user?.fullName || "User"}
        </p>
      </div>

      <div className="flex flex-col">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.title;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSectionChange(item.title)}
              className={`flex cursor-pointer items-center gap-3 border-l-2 px-3 py-4 text-left text-[14px] transition md:gap-2 md:py-3 md:text-[12px] lg:gap-4 lg:py-4 lg:text-[15px] ${
                isActive
                  ? "border-hover text-hover"
                  : "border-transparent text-black hover:bg-gray-100 hover:text-hover"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.7}
                className="shrink-0 md:h-4 md:w-4 lg:h-5 lg:w-5"
              />

              <span className="min-w-0 flex-1">{item.title}</span>

              <ChevronRight size={16} className="text-gray-400 md:hidden" />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="flex w-full cursor-pointer items-center gap-3 border-l-2 border-transparent px-3 py-4 text-left text-[14px] text-red-600 transition hover:text-red-600 md:gap-2 md:py-3 md:text-[12px] lg:gap-3 lg:py-5 lg:text-[16px]"
      >
        <LogOut size={18} strokeWidth={1.7} />
        <span>Log out</span>
        <ChevronRight size={16} className="ml-auto text-gray-400 md:hidden" />
      </button>
    </section>
  );
}
