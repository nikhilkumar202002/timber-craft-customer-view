import React from "react";
import { FiEdit2, FiTrash2, FiPhone, FiMapPin } from "react-icons/fi";
import Badge from "../ui/Badge";
import type { SavedAddress } from "../../data/account";

interface AddressCardProps {
  address: SavedAddress;
  onEdit?: () => void;
  onRemove?: () => void;
  onMakeDefault?: () => void;
}

export default function AddressCard({ address, onEdit, onRemove, onMakeDefault }: AddressCardProps) {
  return (
    <article
      className={`flex flex-col rounded-2xl border bg-white p-5 shadow-xs transition-colors ${
        address.isDefault ? "border-neutral-950 ring-1 ring-neutral-950" : "border-neutral-200/90 hover:border-neutral-400"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FiMapPin className="size-4 text-amber-800" />
          <h3 className="text-sm font-bold text-neutral-900">{address.label}</h3>
        </div>
        {address.isDefault && <Badge variant="default" size="xs" uppercase>Default</Badge>}
      </div>

      <address className="mt-3 flex-1 not-italic text-xs sm:text-sm leading-relaxed text-neutral-600">
        <span className="block font-semibold text-neutral-900">{address.name}</span>
        {address.lines.map((l) => <span key={l} className="block">{l}</span>)}
        <span className="mt-2 inline-flex items-center gap-1.5 text-neutral-500"><FiPhone className="size-3.5" />{address.phone}</span>
      </address>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:border-neutral-950">
          <FiEdit2 className="size-3.5" /> Edit
        </button>
        <button type="button" onClick={onRemove} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-600 hover:border-red-300 hover:text-red-600">
          <FiTrash2 className="size-3.5" /> Remove
        </button>
        {!address.isDefault && onMakeDefault && (
          <button type="button" onClick={onMakeDefault} className="ml-auto text-xs font-semibold text-amber-900 underline underline-offset-2 hover:text-neutral-950">
            Set as default
          </button>
        )}
      </div>
    </article>
  );
}
