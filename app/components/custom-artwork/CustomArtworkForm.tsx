"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiCheckCircle, FiLock, FiShield } from "react-icons/fi";
import CustomizationFields, {
  CustomizationValues,
  initialCustomization,
  PROJECT_TYPES,
  TIMBER_OPTIONS,
  FINISH_OPTIONS,
} from "./CustomizationFields";
import ReferenceImageUpload, { ReferenceFile } from "./ReferenceImageUpload";
import BudgetSelector from "./BudgetSelector";
import { BUDGET_OPTIONS } from "../../data/customArtwork";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

const CONTACT_PREFS = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "phone", label: "Phone call" },
  { value: "email", label: "Email" },
];

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  city: string;
  contactPref: string;
}

type Errors = Partial<Record<keyof CustomizationValues | keyof ContactValues | "budget", string>>;

function FormSection({ step, title, description, children }: { step: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <div className="flex items-start gap-4 mb-6">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-xs font-extrabold text-amber-400">
          {step}
        </span>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-neutral-900">{title}</h2>
          {description && <p className="mt-0.5 text-xs sm:text-sm text-neutral-500">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

const labelFor = (list: { value: string; label: string }[], value: string) =>
  list.find((o) => o.value === value)?.label ?? "—";

export default function CustomArtworkForm() {
  const router = useRouter();
  const [details, setDetails] = useState<CustomizationValues>(initialCustomization);
  const [files, setFiles] = useState<ReferenceFile[]>([]);
  const [budget, setBudget] = useState("");
  const [contact, setContact] = useState<ContactValues>({ name: "", email: "", phone: "", city: "", contactPref: "whatsapp" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!details.projectType) e.projectType = "Choose what you'd like carved.";
    if (details.description.trim().length < 20) e.description = "Please describe your idea in at least 20 characters.";
    if (!budget) e.budget = "Pick the range closest to your budget.";
    if (!contact.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(contact.email)) e.email = "Enter a valid email address.";
    if (contact.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a valid phone number.";
    return e;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.querySelector("[aria-invalid='true'], .text-red-600")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSubmitting(true);
    const ref = `CA-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    // No backend in this static build — hand off to the confirmation page.
    window.setTimeout(() => {
      router.push(`/custom-artwork/success?ref=${ref}&name=${encodeURIComponent(contact.name.split(" ")[0])}`);
    }, 800);
  };

  const dims = [details.height, details.width, details.depth].filter(Boolean);

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        <FormSection step="01" title="Your Project" description="Tell us what you'd like our carvers to create.">
          <CustomizationFields
            values={details}
            onChange={(patch) => setDetails((d) => ({ ...d, ...patch }))}
            errors={errors}
          />
        </FormSection>

        <FormSection step="02" title="Reference Images" description="Optional, but a photo or sketch helps us quote accurately.">
          <ReferenceImageUpload files={files} onChange={setFiles} />
        </FormSection>

        <FormSection step="03" title="Budget Range" description="We'll design within your range and suggest options to match.">
          <BudgetSelector value={budget} onChange={setBudget} error={errors.budget} />
        </FormSection>

        <FormSection step="04" title="Your Details" description="So our design team can reach you with a concept and quote.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input name="name" label="Full name" required autoComplete="name" value={contact.name} error={errors.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} />
            <Input name="email" type="email" label="Email" required autoComplete="email" value={contact.email} error={errors.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} />
            <Input name="phone" type="tel" label="Phone / WhatsApp" required autoComplete="tel" placeholder="+91 98765 43210" value={contact.phone} error={errors.phone} onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))} />
            <Input name="city" label="City / Country" autoComplete="address-level2" value={contact.city} onChange={(e) => setContact((c) => ({ ...c, city: e.target.value }))} />
            <Select name="contactPref" label="Preferred contact" options={CONTACT_PREFS} value={contact.contactPref} onChange={(e) => setContact((c) => ({ ...c, contactPref: e.target.value }))} containerClassName="sm:col-span-2" />
          </div>
          <label className="mt-5 flex items-start gap-2.5 text-xs text-neutral-600 cursor-pointer">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 rounded-md accent-neutral-950" />
            <span>Keep me updated with workshop letters and early access to limited editions.</span>
          </label>
        </FormSection>
      </div>

      {/* Summary */}
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-28 space-y-4">
          <div className="rounded-3xl border border-neutral-900 bg-black p-6 text-white">
            <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">Commission Summary</span>
            <dl className="mt-4 space-y-3 text-xs">
              {[
                ["Project", labelFor(PROJECT_TYPES, details.projectType)],
                ["Timber", labelFor(TIMBER_OPTIONS, details.timber)],
                ["Finish", labelFor(FINISH_OPTIONS, details.finish)],
                ["Size", dims.length ? `${dims.join(" × ")} ${details.unit}` : "—"],
                ["Quantity", details.quantity || "1"],
                ["References", files.length ? `${files.length} image${files.length > 1 ? "s" : ""}` : "—"],
                ["Budget", BUDGET_OPTIONS.find((b) => b.value === budget)?.range ?? "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-neutral-900 pb-2.5">
                  <dt className="text-neutral-400">{k}</dt>
                  <dd className="font-semibold text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <Button
              type="submit"
              variant="white"
              size="lg"
              fullWidth
              isLoading={submitting}
              rightIcon={<FiArrowRight className="size-4" />}
              className="mt-6 font-bold text-neutral-950"
            >
              Submit Request
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
              <FiLock className="size-3" /> Free consultation · no obligation
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-5 space-y-2.5">
            {[
              "Concept sketch & quote within 48 hours",
              "Photo & video updates at every milestone",
              "40% advance, balance only on approval",
            ].map((p) => (
              <p key={p} className="flex items-start gap-2 text-xs text-neutral-700">
                <FiCheckCircle className="size-3.5 text-amber-800 mt-0.5 shrink-0" />
                {p}
              </p>
            ))}
            <p className="flex items-start gap-2 text-xs text-neutral-700">
              <FiShield className="size-3.5 text-amber-800 mt-0.5 shrink-0" />
              Your images are used only for this commission.
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
