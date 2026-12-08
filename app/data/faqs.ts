import type { FaqItem } from "../components/content/FaqAccordion";

export const FAQ_GROUPS: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "orders",
    title: "Orders & Payments",
    items: [
      { question: "Which payment methods do you accept?", answer: "All major credit and debit cards, UPI, net banking, Apple Pay, Google Pay and PayPal. All payments are processed over 256-bit SSL through PCI-DSS compliant gateways." },
      { question: "Can I change or cancel my order?", answer: "Ready-to-ship orders can be changed or cancelled free of charge until they are dispatched. Custom commissions can be cancelled before carving begins; after that the advance covers timber and labour already committed." },
      { question: "Do you offer EMI or instalments?", answer: "Yes. No-cost EMI is available on most cards for orders above ₹10,000, and custom commissions are paid in stages (40% advance, 60% before dispatch)." },
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    items: [
      { question: "How long does delivery take?", answer: "Ready-to-ship pieces dispatch within 2–3 business days and arrive in 5–7 business days across India. International deliveries take 10–15 business days." },
      { question: "How are pieces packed?", answer: "Every piece is wrapped in acid-free tissue and foam, then packed in a custom shock-absorbing wooden crate. All shipments are fully insured." },
      { question: "Do you ship internationally?", answer: "Yes, to over 40 countries. Duties and import taxes are calculated at checkout where possible so there are no surprises on delivery." },
    ],
  },
  {
    id: "custom",
    title: "Custom Commissions",
    items: [
      { question: "How long does a custom piece take?", answer: "Most commissions take 4–8 weeks from design approval, depending on size and detail. Large wall panels and life-size idols may take 10–14 weeks." },
      { question: "Can I see progress while it's being carved?", answer: "Yes. You'll receive photo and video updates at each milestone — rough-out, detail carving and finishing — and can request small refinements along the way." },
      { question: "What do I need to start?", answer: "A reference photo, sketch or description, approximate dimensions and a budget range. Our design team will take it from there with a free consultation." },
    ],
  },
  {
    id: "care",
    title: "Care & Materials",
    items: [
      { question: "Is the wood genuinely solid?", answer: "Always. We carve exclusively in seasoned solid hardwoods — teak, rosewood, sandalwood, walnut, mahogany and cedar. Never MDF, plywood or veneer." },
      { question: "How do I clean my carving?", answer: "Dust weekly with a soft natural-bristle brush and re-wax every three months with beeswax or our botanical balm. Avoid water and chemical sprays." },
      { question: "Will the colour change over time?", answer: "Yes, gently. Natural timbers develop a richer patina with age and light — it's part of the character of an heirloom piece." },
    ],
  },
  {
    id: "returns",
    title: "Returns & Warranty",
    items: [
      { question: "What is your return policy?", answer: "Ready-to-ship items can be returned within 14 days of delivery in original condition. Personalised and custom pieces are non-returnable unless they arrive damaged or differ from the approved design." },
      { question: "What does the 10-year craft warranty cover?", answer: "Structural defects in joinery and carving under normal indoor use — such as joints separating or seasoning cracks. It doesn't cover accidental damage or outdoor exposure." },
    ],
  },
];
