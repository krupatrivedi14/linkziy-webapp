import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/shared/section-heading";

const cases = [
  {
    span: true,
    tag: "For founders",
    tagColor: "#a48bff",
    title: "Build pipeline before you hire SDRs.",
    desc: "Run inbound content and outbound prospecting yourself. Pipeline compounds while you stay lean.",
    metric: "$1.4M / qtr",
    border: "rgba(124,92,255,.22)",
    bg: "linear-gradient(135deg, rgba(28,24,44,.7), rgba(15,15,24,.7))",
  },
  { tag: "For agencies", tagColor: "#36e2b4", title: "Run every client as one.", desc: "Per-client workspaces, multi-account routing and white-label reporting.", cta: "Agency control", ctaColor: "#7af0d2" },
  { tag: "For sales teams", tagColor: "#a48bff", title: "Six tools become one.", desc: "Predictable LinkedIn pipeline. No more spreadsheet attribution.", cta: "+312% replies", ctaColor: "#c3b4ff" },
  { tag: "For recruiters", tagColor: "#9b9eb0", title: "Passive candidates that reply.", desc: "AI personalization makes every outreach feel hand-written.", cta: "+40% response", ctaColor: "#9b9eb0" },
  { tag: "For creators", tagColor: "#36e2b4", title: "Followers into meetings.", desc: "Inbound and outbound, one system, one funnel.", cta: "+8.4× reply", ctaColor: "#7af0d2" },
];

export function UseCases() {
  return (
    <section id="usecases" className="relative z-[2] mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Built for operators"
        eyebrowColor="#36e2b4"
        title="Whoever runs LinkedIn"
        emphasis="as a channel."
        emphasisColor="#36e2b4"
        description="One operating system that bends to how your team actually sells and builds."
      />

      <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            className={c.span ? "sm:col-span-2" : ""}
          >
            <Link
              to="/pricing"
              className="group relative block overflow-hidden rounded-[20px] border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
              style={{ borderColor: c.border ?? "rgba(255,255,255,.08)", background: c.bg ?? "rgba(255,255,255,.025)" }}
            >
              {c.span && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-[200px] w-[200px] rounded-full blur-2xl"
                  style={{ background: "radial-gradient(closest-side, rgba(124,92,255,.28), transparent)" }}
                />
              )}
              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="mb-2 text-[0.74rem] font-semibold uppercase tracking-[0.08em]" style={{ color: c.tagColor }}>
                    {c.tag}
                  </div>
                  <h3 className="mb-2.5 text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground sm:text-[1.4rem]">
                    {c.title}
                  </h3>
                  <p className="max-w-[440px] text-[0.92rem] leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
                {c.metric && (
                  <span className="shrink-0 whitespace-nowrap rounded-[11px] bg-primary-soft px-3.5 py-2 text-[0.84rem] font-semibold text-primary-light">
                    {c.metric}
                  </span>
                )}
              </div>
              {c.cta && (
                <span className="relative mt-3.5 inline-block text-[0.82rem] font-semibold" style={{ color: c.ctaColor }}>
                  {c.cta} →
                </span>
              )}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
