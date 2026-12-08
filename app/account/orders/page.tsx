"use client";

import React, { useState } from "react";
import { FiPackage } from "react-icons/fi";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import OrderCard from "../../components/account/OrderCard";
import EmptyState from "../../components/ui/EmptyState";
import { ACCOUNT_ORDERS } from "../../data/account";

const FILTERS = ["All", "Active", "Delivered", "Cancelled"] as const;
type Filter = (typeof FILTERS)[number];

export default function AccountOrdersPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const orders = ACCOUNT_ORDERS.filter((o) => {
    if (filter === "All") return true;
    if (filter === "Active") return o.status === "Processing" || o.status === "Shipped" || o.status === "Carving";
    return o.status === filter;
  });

  return (
    <div>
      <AccountPageHeader title="Orders & Tracking" description="Follow deliveries, download invoices and reorder favourites." />

      <div role="tablist" aria-label="Filter orders" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === f ? "bg-neutral-950 text-white" : "border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {orders.length > 0 ? (
        <div className="space-y-5">
          {orders.map((o) => <OrderCard key={o.id} order={o} />)}
        </div>
      ) : (
        <EmptyState
          variant="card"
          icon={<FiPackage className="size-8" />}
          title={`No ${filter.toLowerCase()} orders`}
          description="When you place an order it will show up here."
          action={{ label: "Browse the Shop", href: "/shop" }}
        />
      )}
    </div>
  );
}
