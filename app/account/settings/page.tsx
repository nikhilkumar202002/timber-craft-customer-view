"use client";

import React, { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import AccountPageHeader from "../../components/account/AccountPageHeader";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";

function SettingsCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs">
      <h2 className="text-base font-bold text-neutral-900">{title}</h2>
      <p className="mt-0.5 mb-5 text-xs text-neutral-500">{description}</p>
      {children}
    </section>
  );
}

function Toggle({ label, description, defaultOn = false }: { label: string; description: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-semibold text-neutral-900">{label}</p>
        <p className="text-xs text-neutral-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-neutral-950" : "bg-neutral-200"}`}
      >
        <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [saved, setSaved] = useState<string | null>(null);

  const onSave = (section: string) => (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(section);
    window.setTimeout(() => setSaved(null), 2500);
  };

  const savedNote = (section: string) =>
    saved === section ? (
      <span role="status" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
        <FiCheckCircle className="size-3.5" /> Saved
      </span>
    ) : null;

  return (
    <div className="space-y-6">
      <AccountPageHeader title="Account Settings" description="Update your profile, password and communication preferences." />

      <SettingsCard title="Personal Information" description="Used for orders, invoices and commission updates.">
        <form onSubmit={onSave("profile")} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input name="firstName" label="First name" defaultValue="Ramesh" autoComplete="given-name" />
          <Input name="lastName" label="Last name" defaultValue="Sharma" autoComplete="family-name" />
          <Input name="email" type="email" label="Email" defaultValue="ramesh.sharma@example.com" autoComplete="email" />
          <Input name="phone" type="tel" label="Phone" defaultValue="+91 98765 43210" autoComplete="tel" />
          <Select
            name="language"
            label="Preferred language"
            defaultValue="en"
            options={[
              { label: "English", value: "en" },
              { label: "हिन्दी (Hindi)", value: "hi" },
              { label: "ಕನ್ನಡ (Kannada)", value: "kn" },
              { label: "தமிழ் (Tamil)", value: "ta" },
            ]}
          />
          <Input name="birthday" type="date" label="Birthday (optional)" hint="We'll send a small surprise." />
          <div className="sm:col-span-2 flex items-center justify-end gap-4">
            {savedNote("profile")}
            <Button type="submit" variant="primary" size="md">Save Changes</Button>
          </div>
        </form>
      </SettingsCard>

      <SettingsCard title="Password" description="Use at least 8 characters with a mix of letters, numbers and symbols.">
        <form onSubmit={onSave("password")} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input name="currentPassword" type="password" label="Current password" autoComplete="current-password" containerClassName="sm:col-span-2" />
          <Input name="newPassword" type="password" label="New password" autoComplete="new-password" minLength={8} />
          <Input name="confirmPassword" type="password" label="Confirm new password" autoComplete="new-password" minLength={8} />
          <div className="sm:col-span-2 flex items-center justify-end gap-4">
            {savedNote("password")}
            <Button type="submit" variant="primary" size="md">Update Password</Button>
          </div>
        </form>
      </SettingsCard>

      <SettingsCard title="Notifications" description="Choose how we keep in touch.">
        <div className="divide-y divide-neutral-100">
          <Toggle label="Order & delivery updates" description="SMS and email at every shipping milestone." defaultOn />
          <Toggle label="Commission progress" description="Photos and videos from your carver." defaultOn />
          <Toggle label="Workshop letters" description="Monthly newsletter and care tips." defaultOn />
          <Toggle label="Limited edition alerts" description="Early access before public release." />
        </div>
      </SettingsCard>

      <section className="rounded-2xl border border-red-200 bg-red-50/40 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-red-700">Delete Account</h2>
          <p className="mt-0.5 text-xs text-neutral-600">Permanently remove your account and order history. This can&apos;t be undone.</p>
        </div>
        <Button type="button" variant="danger" size="sm">Delete Account</Button>
      </section>
    </div>
  );
}
