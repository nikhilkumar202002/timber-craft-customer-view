import type { Metadata } from "next";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Terms of Service | TimberCraft",
  description: "The terms that apply when you browse, buy from or commission work through TimberCraft.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Terms of Service"
      description="Please read these terms carefully. By using our website or placing an order, you agree to them."
      sections={[
        {
          id: "general",
          title: "General",
          paragraphs: [
            "These terms govern your use of the TimberCraft website and any purchase or commission you make through it. We may update them from time to time; the version in force at the time of your order applies.",
          ],
        },
        {
          id: "products",
          title: "Handmade Products",
          paragraphs: [
            "Every piece is carved by hand from natural timber. Grain, colour, dimensions (±5%) and small natural features will vary from photographs. These variations are characteristics of handmade work, not defects.",
          ],
        },
        {
          id: "pricing",
          title: "Pricing & Payment",
          bullets: [
            "Prices are shown in Indian Rupees and include applicable GST unless stated otherwise.",
            "We reserve the right to correct pricing errors and will contact you before processing any affected order.",
            "Orders are confirmed only once payment has been received.",
          ],
        },
        {
          id: "commissions",
          title: "Custom Commissions",
          paragraphs: [
            "Custom work is governed additionally by our Commission Guidelines. Carving begins only after written approval of the concept and receipt of the advance payment.",
          ],
        },
        {
          id: "ip",
          title: "Intellectual Property",
          paragraphs: [
            "All designs, photographs and content on this site belong to TimberCraft or its artisans. You retain rights to reference material you provide; you confirm you have the right to share it with us.",
          ],
        },
        {
          id: "liability",
          title: "Limitation of Liability",
          paragraphs: [
            "Our liability for any order is limited to the amount you paid for it. We are not liable for indirect or consequential loss, except where the law does not allow such limits.",
          ],
        },
        {
          id: "law",
          title: "Governing Law",
          paragraphs: ["These terms are governed by the laws of India, with courts at Bengaluru having exclusive jurisdiction."],
        },
      ]}
    />
  );
}
