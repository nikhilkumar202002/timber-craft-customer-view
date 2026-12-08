import type { Metadata } from "next";
import { FiTruck, FiPackage, FiShield, FiGlobe } from "react-icons/fi";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping & Delivery | TimberCraft",
  description: "Delivery timelines, crating, insurance and international shipping for TimberCraft orders.",
};

export default function ShippingPage() {
  return (
    <PolicyPage
      eyebrow="Customer Care"
      title="Shipping & Delivery"
      description="Every piece travels in a custom wooden crate, fully insured, from our studio to your door."
      highlights={[
        { icon: <FiTruck className="size-5" />, title: "Free Over ₹5,000", text: "Free insured shipping across India." },
        { icon: <FiPackage className="size-5" />, title: "Custom Crates", text: "Shock-absorbing wooden crates for every piece." },
        { icon: <FiShield className="size-5" />, title: "Fully Insured", text: "Transit damage replaced or refunded." },
        { icon: <FiGlobe className="size-5" />, title: "40+ Countries", text: "Duties calculated at checkout." },
      ]}
      sections={[
        {
          id: "timelines",
          title: "Delivery Timelines",
          table: {
            head: ["Destination", "Dispatch", "Delivery", "Cost"],
            rows: [
              ["Metro cities (India)", "2–3 days", "3–5 business days", "Free over ₹5,000"],
              ["Rest of India", "2–3 days", "5–7 business days", "Free over ₹5,000"],
              ["USA, UK, EU, UAE", "3–4 days", "8–12 business days", "From ₹3,500"],
              ["Rest of world", "3–4 days", "10–15 business days", "Calculated at checkout"],
            ],
          },
          paragraphs: ["Custom commissions ship once you approve the finished piece; timelines are shared in your commission quote."],
        },
        {
          id: "packing",
          title: "How We Pack",
          bullets: [
            "Each piece is wrapped in acid-free tissue, then cushioned in recycled foam.",
            "Pieces over 12 inches travel in a screwed, custom-built wooden crate.",
            "Fragile ornaments (crowns, flutes, fingers) are individually braced.",
          ],
        },
        {
          id: "tracking",
          title: "Tracking Your Order",
          paragraphs: [
            "You'll receive a tracking link by SMS and email as soon as your order is dispatched. You can also check status any time on our Track Order page or in your account.",
          ],
        },
        {
          id: "damage",
          title: "Transit Damage",
          paragraphs: [
            "In the rare event something arrives damaged, please photograph the crate and piece and contact us within 48 hours. We'll arrange a free repair, replacement or full refund — your choice.",
          ],
        },
        {
          id: "international",
          title: "International Orders",
          bullets: [
            "Duties and taxes are shown at checkout where possible (DDP).",
            "Sandalwood pieces may require additional export documentation; we handle this for you.",
            "Some countries restrict certain timbers — we'll contact you before dispatch if this applies.",
          ],
        },
      ]}
    />
  );
}
