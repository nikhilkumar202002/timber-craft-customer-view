import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "../components/layout/PageHero";
import TrackOrderClient from "./TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Your Order | TimberCraft",
  description: "Check the delivery status of your TimberCraft order.",
};

export default function TrackOrderPage() {
  return (
    <div className="w-full bg-[#fcfbf9] pb-20">
      <PageHero
        eyebrow="Customer Care"
        title="Track Your Order"
        description="Enter your order number to see where your piece is — from our workshop bench to your doorstep."
        breadcrumbs={[{ label: "Track Order" }]}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <Suspense fallback={<div className="h-40 rounded-3xl bg-neutral-100 animate-pulse" />}>
          <TrackOrderClient />
        </Suspense>
      </div>
    </div>
  );
}
