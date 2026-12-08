import type { Metadata } from "next";
import { FiCamera, FiClock, FiCreditCard, FiEdit3 } from "react-icons/fi";
import PolicyPage from "../../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Commission Guidelines | TimberCraft",
  description: "References, timelines, payments, revisions and cancellations — everything to know before commissioning a custom piece.",
};

export default function GuidelinesPage() {
  return (
    <PolicyPage
      eyebrow="Custom Artwork"
      title="Commission Guidelines"
      description="Clear expectations make for beautiful collaborations. Please read these guidelines before starting your custom piece."
      breadcrumbs={[{ label: "Custom Artwork", href: "/custom-artwork" }, { label: "Commission Guidelines" }]}
      highlights={[
        { icon: <FiCamera className="size-5" />, title: "Good References", text: "Clear, well-lit photos from several angles." },
        { icon: <FiClock className="size-5" />, title: "4–8 Weeks", text: "Typical carving time after design approval." },
        { icon: <FiCreditCard className="size-5" />, title: "40 / 60 Payment", text: "Advance on approval, balance before dispatch." },
        { icon: <FiEdit3 className="size-5" />, title: "2 Free Revisions", text: "On the concept sketch, before carving starts." },
      ]}
      sections={[
        {
          id: "references",
          title: "Preparing Your References",
          paragraphs: ["The better your references, the closer the first concept will be to your vision."],
          bullets: [
            "Share at least one front-facing photo; side and back views help for sculptures.",
            "Higher resolution is better — avoid screenshots of screenshots.",
            "For deities, mention your tradition, posture, number of arms, attributes (ayudhas) and vahana.",
            "Note any must-have details and anything you'd like us to leave out.",
          ],
        },
        {
          id: "design",
          title: "Concept, Revisions & Approval",
          bullets: [
            "You'll receive a concept sketch and quote within 48 hours of the consultation.",
            "Two rounds of concept revisions are included free of charge.",
            "Carving begins only after written approval of the final concept and the 40% advance.",
            "Changes after carving begins are possible for small details; structural changes may be quoted separately.",
          ],
        },
        {
          id: "timeline",
          title: "Timelines",
          table: {
            head: ["Piece Type", "Typical Size", "Carving Time"],
            rows: [
              ["Small idol / gift", "Up to 8 in", "3–4 weeks"],
              ["Medium idol / sculpture", "8–24 in", "5–8 weeks"],
              ["Wall panel / relief", "Up to 4 ft", "6–10 weeks"],
              ["Large murti / temple piece", "4 ft +", "10–16 weeks"],
            ],
          },
        },
        {
          id: "payments",
          title: "Payments",
          bullets: [
            "40% advance on concept approval secures timber and your place in the carving schedule.",
            "60% balance is due after you approve the finished piece on video, before dispatch.",
            "Corporate orders may pay against a purchase order with GST invoicing.",
          ],
        },
        {
          id: "natural-variation",
          title: "Natural Variation",
          paragraphs: [
            "Every piece is carved by hand from natural timber. Grain, colour and small natural features will vary and are part of what makes your piece unique. These are not defects.",
          ],
        },
        {
          id: "cancellation",
          title: "Cancellations",
          bullets: [
            "Before carving begins: full refund of the advance, less ₹1,000 design fee.",
            "After carving begins: the advance is non-refundable, as it covers timber and labour already committed.",
            "If we cannot deliver what was approved, you'll receive a full refund.",
          ],
        },
      ]}
    />
  );
}
