import Image from "next/image";
import Link from "next/link";
import { FiPackage, FiEdit3, FiHeart, FiAward, FiArrowRight } from "react-icons/fi";
import AccountPageHeader from "../components/account/AccountPageHeader";
import OrderCard from "../components/account/OrderCard";
import Button from "../components/ui/Button";
import { ACCOUNT_ORDERS, CUSTOM_COMMISSIONS, COMMISSION_STAGES } from "../data/account";

const stats = [
  { icon: FiPackage, label: "Orders", value: "12", href: "/account/orders" },
  { icon: FiEdit3, label: "Commissions", value: "2", href: "/account/custom-orders" },
  { icon: FiHeart, label: "Wishlist", value: "4", href: "/wishlist" },
  { icon: FiAward, label: "Patron Points", value: "2,450", href: "/account/settings" },
];

export default function AccountOverviewPage() {
  const recent = ACCOUNT_ORDERS[0];
  const active = CUSTOM_COMMISSIONS.find((c) => c.stage < COMMISSION_STAGES.length - 1);

  return (
    <div className="space-y-8">
      <AccountPageHeader title="Namaste, Ramesh" description="Here's what's happening with your TimberCraft pieces." />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} href={s.href} className="group rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs transition-all hover:border-neutral-400 hover:shadow-md">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 transition-colors group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400">
                <Icon className="size-4.5" />
              </div>
              <span className="mt-4 block text-2xl font-extrabold tracking-tight text-neutral-950">{s.value}</span>
              <span className="text-xs font-medium text-neutral-500">{s.label}</span>
            </Link>
          );
        })}
      </div>

      {active && (
        <section className="overflow-hidden rounded-3xl border border-neutral-900 bg-black text-white">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="relative md:col-span-4 aspect-[4/3] md:aspect-auto">
              <Image src={active.image} alt={active.title} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
            </div>
            <div className="md:col-span-8 p-6 sm:p-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">Commission in Progress</span>
              <h2 className="mt-1 text-xl font-bold">{active.title}</h2>
              <p className="mt-1 text-xs text-neutral-400">{active.timber} · {active.size}</p>
              <div className="mt-5 flex gap-1.5">
                {COMMISSION_STAGES.map((stage, i) => (
                  <span key={stage} title={stage} className={`h-1.5 flex-1 rounded-full ${i <= active.stage ? "bg-amber-400" : "bg-neutral-800"}`} />
                ))}
              </div>
              <p className="mt-2 text-xs font-semibold text-amber-400">Now: {COMMISSION_STAGES[active.stage]}</p>
              <p className="mt-3 text-sm text-neutral-300">{active.note}</p>
              <Link href="/account/custom-orders" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-amber-400">
                View Commission <FiArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900">Most Recent Order</h2>
          <Link href="/account/orders" className="text-xs font-bold text-amber-900 hover:text-neutral-950">View all orders &rarr;</Link>
        </div>
        <OrderCard order={recent} />
      </section>

      <section className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-neutral-900">Dreaming of something one-of-a-kind?</h2>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Patrons receive a free 3D concept render on their next commission.</p>
        </div>
        <Button href="/custom-artwork/request" variant="primary" size="md" rounded="xl">Start a Commission</Button>
      </section>
    </div>
  );
}
