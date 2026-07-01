export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  cta: string;
  featured?: boolean;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For founders running LinkedIn solo.",
    monthly: 39,
    annual: 31,
    cta: "Start free trial",
    features: [
      "1 LinkedIn account",
      "Outbound + inbound engine",
      "AI sequences & content writer",
      "Unified inbox",
      "300 AI credits / mo",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For operators scaling LinkedIn as a channel.",
    monthly: 79,
    annual: 63,
    cta: "Start free trial",
    featured: true,
    features: [
      "3 LinkedIn accounts",
      "Full Growth OS",
      "Unlimited sequences & content",
      "Multi-account dashboard",
      "1,000 AI credits / mo",
      "Priority support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "For agencies and B2B sales teams.",
    monthly: 149,
    annual: 119,
    cta: "Talk to sales",
    features: [
      "10 LinkedIn accounts",
      "Team workspace + roles",
      "White-label reports",
      "Unlimited AI credits",
      "Dedicated success manager",
      "SSO & SLA",
    ],
  },
];
