import { ArrowLeft } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";
import AccountSlider from "./AccountSlider";

export default function AccountLayout({
  children,
  activeSection,
  onSectionChange,
  user,
  onLogout,
  showMobileContent,
}) {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-5 md:py-8">
      <div className="mb-6 md:mb-7">
        <Breadcrumb
          items={[
            { label: "Account", href: "/account" },
            ...(showMobileContent ? [{ label: activeSection }] : []),
          ]}
        />
      </div>

      <div className="flex flex-col gap-5 md:flex-row md:gap-4 lg:gap-8">
        {/* Account menu */}
        <div className={showMobileContent ? "hidden md:block" : "block"}>
          <AccountSlider
            activeSection={activeSection}
            onSectionChange={onSectionChange}
            user={user}
            onLogout={onLogout}
          />
        </div>

        {/* Selected section */}
        <section
          className={`min-w-0 flex-1 ${
            showMobileContent ? "block" : "hidden md:block"
          }`}
        >
          {showMobileContent && (
            <button
              type="button"
              onClick={() => onSectionChange("")}
              className="mb-5 flex items-center gap-2 text-[14px] text-hover md:hidden"
            >
              <ArrowLeft size={18} />
              Back to account
            </button>
          )}

          {children}
        </section>
      </div>
    </main>
  );
}
