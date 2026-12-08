"use client";

import React, { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import AddressCard from "../../components/account/AddressCard";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { SAVED_ADDRESSES, SavedAddress } from "../../data/account";

const emptyForm = { label: "", name: "", phone: "", line1: "", line2: "", city: "", pincode: "" };

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<SavedAddress[]>(SAVED_ADDRESSES);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (a: SavedAddress) => {
    setEditingId(a.id);
    setForm({ label: a.label, name: a.name, phone: a.phone, line1: a.lines[0] ?? "", line2: a.lines[1] ?? "", city: a.lines[2] ?? "", pincode: "" });
    setFormOpen(true);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [form.line1, form.line2, [form.city, form.pincode].filter(Boolean).join(" ")].filter(Boolean);
    if (editingId) {
      setAddresses((list) => list.map((a) => (a.id === editingId ? { ...a, label: form.label, name: form.name, phone: form.phone, lines } : a)));
    } else {
      setAddresses((list) => [...list, { id: `addr-${list.length + 1}-${form.label}`, label: form.label || "Other", name: form.name, phone: form.phone, lines, isDefault: list.length === 0 }]);
    }
    setFormOpen(false);
  };

  const field = (key: keyof typeof emptyForm) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  return (
    <div>
      <AccountPageHeader
        title="Saved Addresses"
        description="Manage delivery addresses for faster checkout."
        action={!formOpen && <Button type="button" variant="primary" size="sm" rounded="xl" leftIcon={<FiPlus className="size-4" />} onClick={openNew}>Add Address</Button>}
      />

      {formOpen && (
        <form onSubmit={save} className="mb-6 rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-900">{editingId ? "Edit Address" : "New Address"}</h2>
            <button type="button" onClick={() => setFormOpen(false)} aria-label="Close form" className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950">
              <FiX className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input name="label" label="Label" placeholder="Home, Office…" required {...field("label")} />
            <Input name="addrName" label="Recipient name" required autoComplete="name" {...field("name")} />
            <Input name="addrPhone" type="tel" label="Phone" required autoComplete="tel" {...field("phone")} />
            <Input name="pincode" label="PIN / ZIP code" autoComplete="postal-code" {...field("pincode")} />
            <Input name="line1" label="Address line 1" required autoComplete="address-line1" containerClassName="sm:col-span-2" {...field("line1")} />
            <Input name="line2" label="Address line 2" autoComplete="address-line2" {...field("line2")} />
            <Input name="city" label="City, State" required autoComplete="address-level2" {...field("city")} />
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <Button type="button" variant="secondary" size="md" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="md">Save Address</Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {addresses.map((a) => (
          <AddressCard
            key={a.id}
            address={a}
            onEdit={() => openEdit(a)}
            onRemove={() => setAddresses((list) => list.filter((x) => x.id !== a.id))}
            onMakeDefault={() => setAddresses((list) => list.map((x) => ({ ...x, isDefault: x.id === a.id })))}
          />
        ))}
        <button
          type="button"
          onClick={openNew}
          className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 text-sm font-semibold text-neutral-500 transition-colors hover:border-neutral-950 hover:text-neutral-950"
        >
          <FiPlus className="size-5" />
          Add a new address
        </button>
      </div>
    </div>
  );
}
