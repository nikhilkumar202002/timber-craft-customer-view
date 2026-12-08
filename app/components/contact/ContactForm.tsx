"use client";

import React, { useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

const topics = [
  { label: "Order or delivery question", value: "order" },
  { label: "Custom commission enquiry", value: "custom" },
  { label: "Corporate & bulk orders", value: "corporate" },
  { label: "Care & restoration advice", value: "care" },
  { label: "Something else", value: "other" },
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // No backend in this static build — simulate a short network round-trip.
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 700);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center text-center py-10">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
          <FiCheckCircle className="size-8" />
        </div>
        <h3 className="mt-5 text-xl font-bold text-neutral-900">Message received</h3>
        <p className="mt-2 max-w-sm text-sm text-neutral-600">
          Thank you for writing to us. A member of our care team will reply within one business day.
        </p>
        <Button type="button" variant="secondary" size="sm" rounded="full" className="mt-6" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input name="name" label="Full name" placeholder="Your name" required autoComplete="name" />
      <Input name="email" type="email" label="Email" placeholder="you@example.com" required autoComplete="email" />
      <Input name="phone" type="tel" label="Phone (optional)" placeholder="+91 98765 43210" autoComplete="tel" />
      <Select name="topic" label="Topic" options={topics} defaultValue="" placeholder="Choose a topic" required />
      <Input name="orderId" label="Order reference (optional)" placeholder="e.g. TC-849201" containerClassName="sm:col-span-2" />
      <Textarea name="message" label="Message" placeholder="How can we help?" required containerClassName="sm:col-span-2" />
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <p className="text-[11px] text-neutral-500">We never share your details. See our privacy policy.</p>
        <Button type="submit" variant="primary" size="md" rounded="xl" isLoading={loading} rightIcon={<FiSend className="size-4" />}>
          Send Message
        </Button>
      </div>
    </form>
  );
}
