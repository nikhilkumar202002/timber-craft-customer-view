export interface BudgetOption {
  value: string;
  label: string;
  range: string;
  description: string;
}

export const BUDGET_OPTIONS: BudgetOption[] = [
  { value: "essential", label: "Essential", range: "₹5,000 – ₹15,000", description: "Small idols, plaques & engraved gifts" },
  { value: "signature", label: "Signature", range: "₹15,000 – ₹40,000", description: "Detailed idols & medium sculptures" },
  { value: "heirloom", label: "Heirloom", range: "₹40,000 – ₹1,00,000", description: "Large murtis & carved wall panels" },
  { value: "masterwork", label: "Masterwork", range: "₹1,00,000+", description: "Temple pieces, life-size & bulk orders" },
];
