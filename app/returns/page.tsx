import type { Metadata } from "next";
import { FiRotateCcw, FiTruck, FiCreditCard, FiAward } from "react-icons/fi";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Returns & Exchanges | TimberCraft",
  description: "14-day returns on ready-to-ship pieces, free return pickup and our 10-year craft warranty.",
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Customer Care"
      title="Returns & Exchanges"
      description="We want you to love your piece. If it isn't right, we'll make it easy to return or exchange."
      highlights={[
        { icon: <FiRotateCcw className="size-5" />, title: "14-Day Returns", text: "On ready-to-ship pieces in original condition." },
        { icon: <FiTruck className="size-5" />, title: "Free Pickup", text: "We collect from your door across India." },
        { icon: <FiCreditCard className="size-5" />, title: "Fast Refunds", text: "Processed within 5–7 business days." },
        { icon: <FiAward className="size-5" />, title: "10-Year Warranty", text: "On joinery and carving defects." },
      ]}
      sections={[
        {
          id: "eligibility",
          title: "What Can Be Returned",
          bullets: [
            "Ready-to-ship items within 14 days of delivery, unused and in original packaging.",
            "Personalised, engraved and custom-commissioned pieces are non-returnable unless damaged or different from the approved design.",
            "Gift cards and sale items marked 'Final Sale' cannot be returned.",
          ],
        },
        {
          id: "how",
          title: "How to Start a Return",
          bullets: [
            "Email care@timbercraft.com or message us on WhatsApp with your order number.",
            "Repack the piece in its original crate — we'll send packing material if needed.",
            "Our courier partner will collect it within 2–3 business days.",
          ],
        },
        {
          id: "exchanges",
          title: "Exchanges",
          paragraphs: [
            "Prefer a different size, timber or finish? We'll exchange at no extra shipping cost; any price difference is charged or refunded.",
          ],
        },
        {
          id: "warranty",
          title: "10-Year Craft Warranty",
          paragraphs: [
            "Our warranty covers structural defects in joinery and seasoning cracks under normal indoor use. It doesn't cover accidental damage, outdoor exposure or natural colour change.",
          ],
        },
      ]}
    />
  );
}
