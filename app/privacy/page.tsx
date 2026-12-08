import type { Metadata } from "next";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | TimberCraft",
  description: "What personal data TimberCraft collects, how we use it, and the choices you have.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="We collect only what we need to make and deliver your pieces — and we never sell your data."
      sections={[
        {
          id: "collect",
          title: "Information We Collect",
          bullets: [
            "Contact details: name, email, phone number and delivery addresses.",
            "Order details: items purchased, commission briefs and reference images you upload.",
            "Payment confirmation from our payment partners (we never store full card numbers).",
            "Basic usage data such as pages visited and device type, to improve the site.",
          ],
        },
        {
          id: "use",
          title: "How We Use It",
          bullets: [
            "To process orders, carve commissions and arrange delivery.",
            "To send order, shipping and commission updates.",
            "To send newsletters — only if you opt in, and you can unsubscribe any time.",
            "To prevent fraud and keep our services secure.",
          ],
        },
        {
          id: "share",
          title: "Who We Share It With",
          paragraphs: [
            "We share data only with partners who help us operate — payment processors, courier partners and email providers — and only what they need. We never sell or rent your personal information.",
          ],
        },
        {
          id: "images",
          title: "Reference Images",
          paragraphs: [
            "Photos you upload for a commission are used solely for that commission. We'll only feature your finished piece in our gallery with your explicit permission.",
          ],
        },
        {
          id: "rights",
          title: "Your Rights",
          bullets: [
            "Access, correct or download the personal data we hold about you.",
            "Ask us to delete your account and associated data.",
            "Withdraw marketing consent at any time.",
          ],
          paragraphs: ["To exercise any of these rights, email privacy@timbercraft.com."],
        },
        {
          id: "cookies",
          title: "Cookies",
          paragraphs: [
            "We use essential cookies to keep your cart and session working, and optional analytics cookies to understand how the site is used. You can manage optional cookies in your browser settings.",
          ],
        },
      ]}
    />
  );
}
