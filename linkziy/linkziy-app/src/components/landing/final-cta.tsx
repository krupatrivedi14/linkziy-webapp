import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/shared/magnetic";

export function FinalCta() {
  return (
    <section className="relative z-[2] mx-auto max-w-[1100px] px-5 pb-20 pt-8 sm:px-8 sm:pb-32 sm:pt-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-primary/25 bg-gradient-to-br from-[#1e1930d9] to-[#0d0e15e6] px-6 py-14 text-center sm:px-10 sm:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-120px] h-[400px] w-[600px] max-w-[120%] -translate-x-1/2 animate-blob blur-[10px]"
          style={{ background: "radial-gradient(closest-side, rgba(124,92,255,.3), transparent 70%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-10 h-[360px] w-[360px] blur-[10px]"
          style={{ background: "radial-gradient(closest-side, rgba(54,226,180,.18), transparent 70%)" }}
        />
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-3.5 py-1.5 text-[0.78rem] font-medium text-[#dfe1ec]">
            14-day free trial · no credit card · cancel anytime
          </div>
          <h2 className="mx-auto mb-4.5 max-w-[680px] text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#f7f7fb]">
            Your LinkedIn Growth OS is <span className="text-display text-accent">waiting</span>.
          </h2>
          <p className="mx-auto mb-8 max-w-[520px] text-[clamp(1.05rem,1.6vw,1.2rem)] leading-relaxed text-[#b9bccb]">
            Connect LinkedIn in 60 seconds, draft your first post with AI, and start booking meetings — all from one
            dashboard.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Magnetic>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-[13px] border border-white/[0.14] bg-gradient-to-br from-[#8a6bff] to-[#7c5cff] px-7 py-4 text-[1.05rem] font-semibold text-white shadow-[0_14px_40px_rgba(124,92,255,0.45)] transition hover:brightness-110"
              >
                Start free <ArrowRight className="h-4 w-4 opacity-75" />
              </Link>
            </Magnetic>
            <a
              href="#workflow"
              className="inline-flex items-center gap-2 rounded-[13px] border border-white/[0.14] bg-white/[0.05] px-7 py-4 text-[1.05rem] font-medium text-[#eef0f6] transition hover:bg-white/[0.1]"
            >
              Book a demo
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
