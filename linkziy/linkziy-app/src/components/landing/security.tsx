import { motion } from "framer-motion";
import { Check } from "lucide-react";

const badges = ["SOC 2 Type II", "GDPR Compliant", "Dedicated proxies per account", "Automatic account warm-up"];

export function Security() {
  return (
    <section className="relative z-[2] mx-auto max-w-[1100px] px-5 py-12 sm:px-8 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-gradient-to-br from-[#141520b3] to-[#0d0e15d9] p-7 sm:p-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-10 h-[300px] w-[300px] rounded-full blur-2xl"
          style={{ background: "radial-gradient(closest-side, rgba(54,226,180,.12), transparent)" }}
        />
        <div className="relative grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft/50 px-3.5 py-1.5 text-[0.78rem] font-medium uppercase tracking-[0.1em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#36e2b4]" />
              Trust &amp; safety
            </div>
            <h2 className="mb-3.5 text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold leading-tight tracking-[-0.025em] text-foreground">
              Built for safety.
              <br />
              Respected by LinkedIn.
            </h2>
            <p className="mb-6 text-[1rem] leading-relaxed text-muted-foreground">
              Connection throttling, a dedicated proxy per account, isolated sessions and automatic warm-up.
            </p>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="text-[1.7rem] font-semibold tracking-[-0.02em] text-foreground">12M+</div>
                <div className="text-[0.82rem] text-muted-foreground-2">actions shipped</div>
              </div>
              <div className="w-px self-stretch bg-white/10" />
              <div>
                <div className="text-[1.7rem] font-semibold tracking-[-0.02em] text-accent-light">Zero</div>
                <div className="text-[0.82rem] text-muted-foreground-2">suspensions reported</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            {badges.map((b) => (
              <div
                key={b}
                className="flex items-center gap-3 rounded-[13px] border border-white/[0.07] bg-white/[0.03] px-4 py-3.5"
              >
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-accent-soft text-accent-light">
                  <Check className="h-[15px] w-[15px]" strokeWidth={2.4} />
                </span>
                <span className="flex-1 text-[0.9rem] font-medium text-[#dfe1ec]">{b}</span>
                <span className="text-[0.7rem] tracking-[0.06em] text-muted-foreground-2">VERIFIED</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
