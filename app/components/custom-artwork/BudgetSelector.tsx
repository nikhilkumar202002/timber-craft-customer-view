"use client";

import React from "react";
import { FiCheck } from "react-icons/fi";

export interface BudgetOption {
  value: string;
  label: string;
  range: string;
  description: string;
}

export const BUDGET_OPTIONS: BudgetOption[] = [
  { value: "essential", label: "Essential", range: "₹5,000 – ₹15,000", description: "Small idols, plaques & engraved gifts" },
  { value: "signature", label: "Signature", range: "₹15,000 – ₹40,000", description: "Detailed idols & medium sculptures" },
  { value: "heirloom", label: "Heirloom", range: "₹40,000 – ₹1,00,000", description: "Large murtis & carved wall panels" },
  { value: "masterwork", label: "Masterwork", range: "₹1,00,000+", description: "Temple pieces, life-size & bulk orders" },
];

interface BudgetSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function BudgetSelector({ value, onChange, error }: BudgetSelectorProps) {
  return (
    <fieldset>
      <legend className="sr-only">Budget range</legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {BUDGET_OPTIONS.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-all ${
                selected
                  ? "border-neutral-950 bg-neutral-950 text-white shadow-md"
                  : "border-neutral-200 bg-white hover:border-neutral-400"
              }`}
            >
              <input
                type="radio"
                name="budget"
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase tracking-widest ${selected ? "text-amber-400" : "text-amber-900"}`}>
                  {opt.label}
                </span>
                <span
                  className={`flex size-5 items-center justify-center rounded-full border ${
                    selected ? "border-amber-400 bg-amber-400 text-neutral-950" : "border-neutral-300"
                  }`}
                >
                  {selected && <FiCheck className="size-3" />}
                </span>
              </div>
              <span className="mt-1.5 text-base font-bold">{opt.range}</span>
              <span className={`mt-0.5 text-xs ${selected ? "text-neutral-400" : "text-neutral-500"}`}>{opt.description}</span>
            </label>
          );
        })}
      </div>
      {error && <p className="mt-2 text-[11px] font-medium text-red-600">{error}</p>}
    </fieldset>
  );
}
