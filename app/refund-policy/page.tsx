import type { Metadata } from "next";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy | TimberCraft",
  description: "How and when refunds are processed for TimberCraft orders and custom commissions.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Refund Policy"
      description="How refunds work for ready-to-ship orders, custom commissions and cancelled orders."
      sections={[
        {
          id: "timelines",
          title: "Refund Timelines",
          table: {
            head: ["Payment Method", "Refund To", "Time After Approval"],
            rows: [
              ["Credit / Debit card", "Original card", "5–7 business days"],
              ["UPI / Net banking", "Original account", "3–5 business days"],
              ["Wallets & PayPal", "Original wallet", "2–4 business days"],
              ["Cash on delivery", "Bank transfer (NEFT)", "5–7 business days"],
            ],
          },
        },
        {
          id: "ready-to-ship",
          title: "Ready-to-Ship Orders",
          paragraphs: [
            "Once a returned item passes inspection at our studio, we issue a full refund of the item price. Original shipping charges are refunded if the return is due to our error or transit damage.",
          ],
        },
        {
          id: "custom",
          title: "Custom Commissions",
          bullets: [
            "Cancelled before carving: full refund of the advance, less a ₹1,000 design fee.",
            "Cancelled after carving begins: the advance is non-refundable.",
            "Piece differs materially from the approved design: full refund or free re-carve.",
          ],
        },
        {
          id: "cancelled",
          title: "Cancelled Orders",
          paragraphs: ["Orders cancelled before dispatch are refunded in full, automatically, to the original payment method."],
        },
      ]}
    />
  );
}
