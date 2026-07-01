import * as React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { plans } from "@/data/plans";
import { SectionHeading } from "@/components/shared/section-heading";
import { Magnetic } from "@/components/shared/magnetic";

export function PricingSection({ showHeading = true, id = "pricing" }: { showHeading?: boolean; id?: string }) {
  const [annual, setAnnual] = React.useState(true);

  return (
    <section id={id} className="relative z-[2] mx-auto max-w-[1160px] scroll-mt-[70px] px-5 py-16 sm:px-8 sm:py-24">
      {showHeading && (
        <SectionHeading
          eyebrow="Simple pricing"
          title="Plans that scale"
          emphasis="with your pipeline."
          description="Every plan includes both engines. Upgrade for more seats, accounts, and AI credits as you grow."
          align="center"
          className="mx-auto"
        />
      )}

      <div className="mt-8 flex items-center justify-center gap-3">
        <span className={cn("text-sm font-medium", !annual ? "text-foreground" : "text-muted-foreground")}>Monthly</span>
        <button
          onClick={() => setAnnual((a) => !a)}
          className={cn(
            "relative h-7 w-[52px] rounded-full border transition-colors",
            annual ? "border-primary/40 bg-primary" : "border-white/15 bg-white/10"
          )}
          aria-label="Toggle annual billing"
        >
          <span
            className={cn(
              "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-transform",
              annual ? "translate-x-[26px]" : "translate-x-0.5"
            )}
          />
        </button>
        <span className={cn("text-sm font-medium", annual ? "text-foreground" : "text-muted-foreground")}>
          Annual <span className="text-accent-light">· save 20%</span>
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={cn(
              "relative flex flex-col rounded-[22px] border p-7 sm:p-8",
              plan.featured
                ? "border-primary/40 bg-gradient-to-b from-[#211c33] to-[#12121c] shadow-[0_20px_60px_-20px_rgba(124,92,255,0.35)] md:-translate-y-3"
                : "border-white/[0.08] bg-white/[0.025]"
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#8a6bff] to-[#7c5cff] px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_rgba(124,92,255,0.4)]">
                Most popular
              </span>
            )}
            <h3 className="text-[1.15rem] font-semibold text-foreground">{plan.name}</h3>
            <p className="mt-1.5 text-[0.86rem] text-muted-foreground">{plan.tagline}</p>
            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-[2.6rem] font-semibold tracking-[-0.03em] text-foreground">
                ${annual ? plan.annual : plan.monthly}
              </span>
              <span className="text-sm text-muted-foreground-2">/ mo</span>
            </div>
            {annual && (
              <p className="mt-1 text-xs text-muted-foreground-2">Billed ${plan.annual * 12} annually</p>
            )}

            <Magnetic>
              <Link
                to="/register"
                className={cn(
                  "mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition",
                  plan.featured
                    ? "border border-white/[0.14] bg-gradient-to-br from-[#8a6bff] to-[#7c5cff] text-white shadow-[0_8px_26px_rgba(124,92,255,0.4)] hover:brightness-110"
                    : "border border-white/[0.12] bg-white/[0.06] text-foreground hover:bg-white/[0.1]"
                )}
              >
                {plan.cta} <ArrowRight className="h-3.5 w-3.5 opacity-70" />
              </Link>
            </Magnetic>

            <ul className="mt-7 flex flex-col gap-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[0.88rem] text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-center text-[0.84rem] text-muted-foreground-2">
        Every plan · 99.9% uptime · cancel anytime · annual billing saves 20%
      </p>
    </section>
  );
}
