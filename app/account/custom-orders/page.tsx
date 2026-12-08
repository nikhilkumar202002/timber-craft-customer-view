import Image from "next/image";
import { FiCheck, FiMessageCircle } from "react-icons/fi";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { CUSTOM_COMMISSIONS, COMMISSION_STAGES } from "../../data/account";

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CustomOrdersPage() {
  return (
    <div>
      <AccountPageHeader
        title="Custom Commissions"
        description="Follow every stage of your bespoke pieces, from brief to delivery."
        action={<Button href="/custom-artwork/request" variant="primary" size="sm" rounded="xl">New Commission</Button>}
      />

      <div className="space-y-6">
        {CUSTOM_COMMISSIONS.map((c) => {
          const done = c.stage >= COMMISSION_STAGES.length - 1;
          return (
            <article key={c.id} className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative sm:col-span-4 aspect-[4/3] sm:aspect-auto bg-neutral-100">
                  <Image src={c.image} alt={c.title} fill sizes="(max-width: 640px) 100vw, 30vw" className="object-cover" />
                </div>
                <div className="sm:col-span-8 p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-neutral-500">{c.id}</span>
                      <h2 className="text-base sm:text-lg font-bold text-neutral-900">{c.title}</h2>
                    </div>
                    <Badge variant={done ? "success" : "amber"} size="sm" dot pulse={!done}>
                      {done ? "Delivered" : COMMISSION_STAGES[c.stage]}
                    </Badge>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div><dt className="text-neutral-500">Timber</dt><dd className="font-semibold text-neutral-900">{c.timber}</dd></div>
                    <div><dt className="text-neutral-500">Size</dt><dd className="font-semibold text-neutral-900">{c.size}</dd></div>
                    <div><dt className="text-neutral-500">Started</dt><dd className="font-semibold text-neutral-900">{c.started}</dd></div>
                    <div><dt className="text-neutral-500">Quote</dt><dd className="font-semibold text-neutral-900">{formatINR(c.quote)}</dd></div>
                  </dl>

                  {/* Stage tracker */}
                  <ol className="mt-6 grid grid-cols-6 gap-1">
                    {COMMISSION_STAGES.map((stage, i) => {
                      const complete = i < c.stage || done;
                      const current = i === c.stage && !done;
                      return (
                        <li key={stage} className="flex flex-col items-center text-center">
                          <span
                            className={`flex size-7 items-center justify-center rounded-full text-[10px] font-bold ${
                              complete ? "bg-neutral-950 text-amber-400" : current ? "bg-amber-400 text-neutral-950 ring-4 ring-amber-100" : "bg-neutral-100 text-neutral-400"
                            }`}
                          >
                            {complete ? <FiCheck className="size-3.5" /> : i + 1}
                          </span>
                          <span className={`mt-1.5 hidden sm:block text-[10px] leading-tight ${current ? "font-bold text-neutral-900" : "text-neutral-500"}`}>{stage}</span>
                        </li>
                      );
                    })}
                  </ol>

                  <p className="mt-5 rounded-xl bg-neutral-50 border border-neutral-100 px-4 py-3 text-xs text-neutral-700">{c.note}</p>

                  {!done && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800">
                        <FiMessageCircle className="size-3.5" /> Message Your Carver
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
