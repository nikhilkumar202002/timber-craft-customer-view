"use client";

import React from "react";
import { FiCheck } from "react-icons/fi";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";

export interface CustomizationValues {
  projectType: string;
  timber: string;
  finish: string;
  height: string;
  width: string;
  depth: string;
  unit: "in" | "cm";
  quantity: string;
  description: string;
  engraving: string;
  deadline: string;
}

export const initialCustomization: CustomizationValues = {
  projectType: "",
  timber: "teak",
  finish: "wax",
  height: "",
  width: "",
  depth: "",
  unit: "in",
  quantity: "1",
  description: "",
  engraving: "",
  deadline: "",
};

export const PROJECT_TYPES = [
  { value: "idol", label: "Deity Idol / Murti" },
  { value: "sculpture", label: "Sculpture / Figurine" },
  { value: "wall-art", label: "Wall Panel / Relief" },
  { value: "trophy", label: "Trophy / Award" },
  { value: "gift", label: "Personalised Gift" },
  { value: "other", label: "Something Else" },
];

export const TIMBER_OPTIONS = [
  { value: "teak", label: "Burma Teak" },
  { value: "rosewood", label: "Rosewood (Sheesham)" },
  { value: "sandalwood", label: "Sandalwood" },
  { value: "walnut", label: "Black Walnut" },
  { value: "mahogany", label: "Indian Mahogany" },
  { value: "advise", label: "Not sure — please advise" },
];

export const FINISH_OPTIONS = [
  { value: "wax", label: "Natural Antique Wax" },
  { value: "matte", label: "Hand-Rubbed Matte" },
  { value: "gold", label: "24K Gold Leaf Accents" },
  { value: "oil", label: "Food-Grade Mineral Oil" },
];

interface CustomizationFieldsProps {
  values: CustomizationValues;
  onChange: (patch: Partial<CustomizationValues>) => void;
  errors?: Partial<Record<keyof CustomizationValues, string>>;
}

export default function CustomizationFields({ values, onChange, errors = {} }: CustomizationFieldsProps) {
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="block text-xs font-semibold text-neutral-800 mb-2">
          What would you like us to carve? <span className="text-amber-800">*</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {PROJECT_TYPES.map((t) => {
            const selected = values.projectType === t.value;
            return (
              <label
                key={t.value}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-xs font-semibold transition-all ${
                  selected
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                }`}
              >
                <input
                  type="radio"
                  name="projectType"
                  value={t.value}
                  checked={selected}
                  onChange={() => onChange({ projectType: t.value })}
                  className="sr-only"
                />
                <span>{t.label}</span>
                {selected && <FiCheck className="size-3.5 text-amber-400 shrink-0" />}
              </label>
            );
          })}
        </div>
        {errors.projectType && <p className="mt-2 text-[11px] font-medium text-red-600">{errors.projectType}</p>}
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          name="timber"
          label="Preferred timber"
          options={TIMBER_OPTIONS}
          value={values.timber}
          onChange={(e) => onChange({ timber: e.target.value })}
        />
        <Select
          name="finish"
          label="Finish"
          options={FINISH_OPTIONS}
          value={values.finish}
          onChange={(e) => onChange({ finish: e.target.value })}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-neutral-800">Approximate dimensions</span>
          <div role="group" aria-label="Unit" className="inline-flex rounded-lg border border-neutral-200 bg-white p-0.5">
            {(["in", "cm"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onChange({ unit: u })}
                aria-pressed={values.unit === u}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  values.unit === u ? "bg-neutral-950 text-white" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Input name="height" type="number" min={1} placeholder="Height" aria-label={`Height in ${values.unit}`} value={values.height} onChange={(e) => onChange({ height: e.target.value })} />
          <Input name="width" type="number" min={1} placeholder="Width" aria-label={`Width in ${values.unit}`} value={values.width} onChange={(e) => onChange({ width: e.target.value })} />
          <Input name="depth" type="number" min={1} placeholder="Depth" aria-label={`Depth in ${values.unit}`} value={values.depth} onChange={(e) => onChange({ depth: e.target.value })} />
          <Input name="quantity" type="number" min={1} placeholder="Qty" aria-label="Quantity" value={values.quantity} onChange={(e) => onChange({ quantity: e.target.value })} />
        </div>
        <p className="mt-1.5 text-[11px] text-neutral-500">Height × Width × Depth, plus quantity. Rough numbers are fine.</p>
      </div>

      <Textarea
        name="description"
        label="Describe your vision"
        required
        rows={6}
        placeholder="Tell us about the piece — the deity or subject, posture, ornaments, where it will be placed, the occasion…"
        value={values.description}
        error={errors.description}
        hint={`${values.description.length} / 1500 characters`}
        maxLength={1500}
        onChange={(e) => onChange({ description: e.target.value })}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          name="engraving"
          label="Engraving / inscription (optional)"
          placeholder="e.g. With love, The Sharma Family"
          value={values.engraving}
          onChange={(e) => onChange({ engraving: e.target.value })}
        />
        <Input
          name="deadline"
          type="date"
          label="Needed by (optional)"
          value={values.deadline}
          hint="Most commissions take 4–8 weeks."
          onChange={(e) => onChange({ deadline: e.target.value })}
        />
      </div>
    </div>
  );
}
