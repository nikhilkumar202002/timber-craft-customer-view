import type { Metadata } from "next";
import Breadcrumbs from "../components/layout/Breadcrumbs";
import AccountNav from "../components/account/AccountNav";

export const metadata: Metadata = {
  title: "My Account | TimberCraft",
  description: "Manage orders, custom commissions, addresses and account settings.",
};

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <div className="w-full bg-[#fcfbf9] min-h-screen pb-20 pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "My Account" }]} className="mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <AccountNav />
            </div>
          </div>
          <div className="lg:col-span-8 xl:col-span-9 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
