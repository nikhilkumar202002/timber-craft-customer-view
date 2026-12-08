import type { Metadata } from "next";
import { FiShield, FiCreditCard, FiPercent, FiFileText } from "react-icons/fi";
import PolicyPage from "../components/content/PolicyPage";

export const metadata: Metadata = {
  title: "Payment Information | TimberCraft",
  description: "Accepted payment methods, EMI options, security and invoicing at TimberCraft.",
};

export default function PaymentInfoPage() {
  return (
    <PolicyPage
      eyebrow="Customer Care"
      title="Payment Information"
      description="Safe, flexible ways to pay — from UPI to no-cost EMI and staged payments for commissions."
      highlights={[
        { icon: <FiShield className="size-5" />, title: "256-bit SSL", text: "PCI-DSS compliant payment partners." },
        { icon: <FiCreditCard className="size-5" />, title: "All Major Methods", text: "Cards, UPI, wallets, PayPal." },
        { icon: <FiPercent className="size-5" />, title: "No-Cost EMI", text: "On orders above ₹10,000." },
        { icon: <FiFileText className="size-5" />, title: "GST Invoices", text: "Business invoicing on request." },
      ]}
      sections={[
        {
          id: "methods",
          title: "Accepted Payment Methods",
          table: {
            head: ["Method", "Available For", "Notes"],
            rows: [
              ["Credit & debit cards", "India & international", "Visa, Mastercard, Amex, RuPay"],
              ["UPI", "India", "GPay, PhonePe, Paytm and all UPI apps"],
              ["Net banking", "India", "50+ banks supported"],
              ["Wallets", "India & international", "Apple Pay, Google Pay, PayPal"],
              ["Cash on delivery", "India, up to ₹25,000", "Not available for custom pieces"],
            ],
          },
        },
        {
          id: "emi",
          title: "EMI & Instalments",
          paragraphs: [
            "No-cost EMI for 3 and 6 months is available on most credit cards for orders above ₹10,000. Options are shown at checkout.",
          ],
        },
        {
          id: "commissions",
          title: "Paying for Commissions",
          bullets: [
            "40% advance once you approve the concept.",
            "60% balance after you approve the finished piece, before dispatch.",
            "Corporate orders can pay against a purchase order.",
          ],
        },
        {
          id: "security",
          title: "Security",
          paragraphs: [
            "All payments are processed by certified gateways over 256-bit SSL. TimberCraft never sees or stores your full card details.",
          ],
        },
      ]}
    />
  );
}
