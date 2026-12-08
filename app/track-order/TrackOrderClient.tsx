"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiSearch, FiCheck, FiPackage, FiTruck, FiHome, FiClipboard, FiTool } from "react-icons/fi";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ACCOUNT_ORDERS } from "../data/account";

const STEPS = [
  { label: "Order Confirmed", icon: FiClipboard },
  { label: "Prepared & Inspected", icon: FiTool },
  { label: "Crated & Dispatched", icon: FiPackage },
  { label: "In Transit", icon: FiTruck },
  { label: "Delivered", icon: FiHome },
];

const stepForStatus: Record<string, number> = {
  Processing: 1,
  Carving: 1,
  Shipped: 3,
  Delivered: 4,
};

export default function TrackOrderClient() {
  const params = useSearchParams();
  const initial = params.get("order") ?? "";
  const [query, setQuery] = useState(initial);
  const [searched, setSearched] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const order = searched ? ACCOUNT_ORDERS.find((o) => o.id.toLowerCase() === searched.trim().toLowerCase()) : undefined;
  const current = order ? stepForStatus[order.status] ?? 0 : 0;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSearched(query);
      setSubmitting(false);
    }, 400);
  };

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-4 items-end">
          <Input name="order" label="Order number" placeholder="e.g. TC-849201" required value={query} onChange={(e) => setQuery(e.target.value)} />
          <Input name="trackEmail" type="email" label="Email or phone" placeholder="Used at checkout" autoComplete="email" />
          <Button type="submit" variant="primary" size="md" isLoading={submitting} leftIcon={<FiSearch className="size-4" />} className="h-[42px]">
            Track
          </Button>
        </div>
        <p className="mt-3 text-[11px] text-neutral-500">Try a sample order: TC-849201 or TC-847760.</p>
      </form>

      {searched && !order && (
        <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 text-sm text-neutral-700">
          We couldn&apos;t find order <span className="font-mono font-bold">{searched}</span>. Please check the number in your confirmation email, or contact our care team.
        </div>
      )}

      {order && (
        <section aria-live="polite" className="rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-100 pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Order</span>
              <p className="font-mono text-lg font-bold text-neutral-900">{order.id}</p>
              <p className="text-xs text-neutral-500">Placed {order.date} · {order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
            </div>
            <div className="sm:text-right">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Status</span>
              <p className="text-base font-bold text-amber-800">{order.status}</p>
              {order.eta && <p className="text-xs text-neutral-600">{order.eta}</p>}
            </div>
          </div>

          <ol className="mt-8 grid grid-cols-1 sm:grid-cols-5 gap-6 sm:gap-2">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < current;
              const active = i === current;
              return (
                <li key={s.label} className="relative flex sm:flex-col items-center gap-3 sm:gap-0 sm:text-center">
                  {i < STEPS.length - 1 && (
                    <span className={`hidden sm:block absolute top-5 left-1/2 h-0.5 w-full ${done ? "bg-neutral-950" : "bg-neutral-200"}`} aria-hidden="true" />
                  )}
                  <span
                    className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full ${
                      done ? "bg-neutral-950 text-amber-400" : active ? "bg-amber-400 text-neutral-950 ring-4 ring-amber-100" : "bg-neutral-100 text-neutral-400"
                    }`}
                  >
                    {done ? <FiCheck className="size-4" /> : <Icon className="size-4" />}
                  </span>
                  <span className={`sm:mt-2 text-xs ${active ? "font-bold text-neutral-900" : done ? "font-semibold text-neutral-700" : "text-neutral-400"}`}>
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
