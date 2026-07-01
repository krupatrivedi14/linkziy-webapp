import * as React from "react";
import { Link } from "react-router-dom";
import { PricingSection } from "@/components/landing/pricing-section";
import { PlanComparisonTable } from "@/components/landing/plan-comparison-table";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";
import { SectionHeading } from "@/components/shared/section-heading";

export function PricingPage() {
  React.useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div>
      <div className="relative pt-[120px] sm:pt-[150px]">
        <AmbientBlobs />
        <div className="relative z-[2] mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Plans built to grow"
            emphasis="with your pipeline."
            description="Start free for 14 days. No credit card required. Upgrade, downgrade, or cancel any time — every plan includes both engines."
            align="center"
            className="mx-auto"
          />
        </div>
      </div>
      <PricingSection showHeading={false} id="plans" />
      <section className="relative z-[2] mx-auto max-w-[1160px] px-5 pb-16 sm:px-8 sm:pb-24">
        <PlanComparisonTable />
        <p className="mt-6 text-center text-[0.84rem] text-muted-foreground-2">
          Already subscribed? Manage your plan from{" "}
          <Link to="/app/billing" className="font-medium text-primary-light hover:underline">
            Billing
          </Link>
          .
        </p>
      </section>
      <Faq />
      <FinalCta />
    </div>
  );
}
