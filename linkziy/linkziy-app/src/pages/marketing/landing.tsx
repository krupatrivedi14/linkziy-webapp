import * as React from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@/components/landing/hero";
import { TrustedBy } from "@/components/landing/trusted-by";
import { Engines } from "@/components/landing/engines";
import { Workflow } from "@/components/landing/workflow";
import { AiSection } from "@/components/landing/ai-section";
import { UseCases } from "@/components/landing/usecases";
import { Comparison } from "@/components/landing/comparison";
import { Testimonials } from "@/components/landing/testimonials";
import { Security } from "@/components/landing/security";
import { PricingSection } from "@/components/landing/pricing-section";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";

export function LandingPage() {
  const location = useLocation();

  React.useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <div id="top">
      <Hero />
      <TrustedBy />
      <Engines />
      <Workflow />
      <AiSection />
      <UseCases />
      <Comparison />
      <Testimonials />
      <Security />
      <PricingSection />
      <Faq />
      <FinalCta />
    </div>
  );
}
