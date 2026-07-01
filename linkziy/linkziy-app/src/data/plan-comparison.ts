export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  label: string;
  values: [ComparisonValue, ComparisonValue, ComparisonValue];
}

export interface ComparisonCategory {
  category: string;
  rows: ComparisonRow[];
}

// Column order matches src/data/plans.ts: Starter, Pro, Scale
export const planComparison: ComparisonCategory[] = [
  {
    category: "Core",
    rows: [
      { label: "LinkedIn accounts", values: ["1", "3", "10"] },
      { label: "Team seats", values: ["1", "5", "Unlimited"] },
      { label: "AI credits / month", values: ["300", "1,000", "Unlimited"] },
    ],
  },
  {
    category: "Outbound engine",
    rows: [
      { label: "Lead sourcing & enrichment", values: [true, true, true] },
      { label: "Active AI sequences", values: ["Up to 3", "Unlimited", "Unlimited"] },
      { label: "ICP & intent scoring", values: [true, true, true] },
      { label: "A/B sequence testing", values: [false, true, true] },
    ],
  },
  {
    category: "Inbound engine",
    rows: [
      { label: "AI content writer", values: [true, true, true] },
      { label: "Content calendar", values: [true, true, true] },
      { label: "Hook scoring", values: [true, true, true] },
      { label: "Multi-account publishing", values: [false, true, true] },
    ],
  },
  {
    category: "Platform",
    rows: [
      { label: "Unified inbox", values: [true, true, true] },
      { label: "Analytics dashboard", values: ["Basic", "Advanced", "Advanced + custom"] },
      { label: "Integrations", values: ["Core (5)", "All integrations", "All + Zapier"] },
      { label: "White-label reports", values: [false, false, true] },
      { label: "API & MCP server access", values: [false, true, true] },
    ],
  },
  {
    category: "Support",
    rows: [
      { label: "Email support", values: [true, true, true] },
      { label: "Priority support", values: [false, true, true] },
      { label: "Dedicated success manager", values: [false, false, true] },
      { label: "SSO & SLA", values: [false, false, true] },
    ],
  },
];
