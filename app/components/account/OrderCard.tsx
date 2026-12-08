import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiTruck, FiRepeat, FiFileText } from "react-icons/fi";
import Badge, { BadgeVariant } from "../ui/Badge";
import type { AccountOrder, OrderStatus } from "../../data/account";

const statusVariant: Record<OrderStatus, BadgeVariant> = {
  Processing: "warning",
  Carving: "amber",
  Shipped: "info",
  Delivered: "success",
  Cancelled: "danger",
};

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function OrderCard({ order }: { order: AccountOrder }) {
  const isActive = order.status === "Processing" || order.status === "Shipped" || order.status === "Carving";

  return (
    <article className="rounded-2xl border border-neutral-200/90 bg-white shadow-xs overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 bg-neutral-50/60 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Order</span>
            <span className="font-mono font-bold text-neutral-900">{order.id}</span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Placed</span>
            <span className="font-semibold text-neutral-800">{order.date}</span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Total</span>
            <span className="font-bold text-neutral-900">{formatINR(order.total)}</span>
          </div>
        </div>
        <Badge variant={statusVariant[order.status]} size="sm" dot pulse={isActive}>
          {order.status}
        </Badge>
      </header>

      <ul className="divide-y divide-neutral-100">
        {order.items.map((item) => (
          <li key={item.slug} className="flex items-center gap-4 px-5 py-4">
            <div className="relative size-16 sm:size-20 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
              <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/products/${item.slug}`} className="text-sm font-bold text-neutral-900 hover:text-amber-800 line-clamp-2">
                {item.name}
              </Link>
              <p className="mt-0.5 text-xs text-neutral-500">Qty {item.qty} · {formatINR(item.price)}</p>
            </div>
          </li>
        ))}
      </ul>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 px-5 py-3.5">
        <p className="text-xs font-semibold text-neutral-600">
          {order.eta ?? (order.status === "Delivered" ? "Delivered — enjoy your heirloom" : "")}
        </p>
        <div className="flex flex-wrap gap-2">
          {isActive && (
            <Link href={`/track-order?order=${order.id}`} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800">
              <FiTruck className="size-3.5" /> Track
            </Link>
          )}
          <button type="button" className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-neutral-950">
            <FiFileText className="size-3.5" /> Invoice
          </button>
          {order.status === "Delivered" && (
            <Link href={`/products/${order.items[0].slug}`} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-neutral-950">
              <FiRepeat className="size-3.5" /> Buy Again
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
