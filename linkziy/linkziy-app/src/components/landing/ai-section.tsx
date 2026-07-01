import { motion } from "framer-motion";
import { Search, Filter, PenLine, MessageSquare, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const pipeline = [
  { n: "01", label: "Enrich", desc: "Profile · company · tech · posts", icon: Search, active: true },
  { n: "02", label: "Qualify", desc: "ICP fit & intent", icon: Filter },
  { n: "03", label: "Write", desc: "Openers · posts · carousels", icon: PenLine },
  { n: "04", label: "Reply", desc: "Context-aware drafts", icon: MessageSquare, active: true, teal: true },
  { n: "05", label: "Optimize", desc: "A/B variants · pace", icon: TrendingUp },
];

const stats = [
  { value: "8.4×", label: "reply uplift", title: "Personalization", color: "#c3b4ff", desc: "AI reads each profile and recent posts, then writes an opener that sounds like you. No templates." },
  { value: "<60s", label: "turnaround", title: "Reply intelligence", color: "#7af0d2", desc: "Every inbound message is scored hot / warm / cold, with a draft reply ready in your voice." },
  { value: "92%", label: "hook accuracy", title: "Content scoring", color: "#f5f5f8", desc: "AI grades hooks against historical LinkedIn data and tells you what will perform before you schedule." },
];

export function AiSection() {
  return (
    <section id="ai" className="relative z-[2] mx-auto max-w-[1100px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Powered by Linkziy AI"
        title="AI isn't a feature."
        emphasis="It's the infrastructure."
        description="Linkziy AI enriches every lead, scores every ICP, writes every opener and drafts every reply — across both engines, in real time."
        align="center"
        className="mx-auto"
      />

      <div className="mt-12 flex flex-wrap items-stretch justify-center gap-2.5">
        {pipeline.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={cn(
              "min-w-[140px] flex-1 rounded-2xl border p-4.5 text-center",
              p.active && !p.teal && "border-primary/20 bg-gradient-to-b from-[#1c182ccc] to-[#0f0f18b3]",
              p.active && p.teal && "border-accent/20 bg-gradient-to-b from-[#14201db3] to-[#0d1211b3]",
              !p.active && "border-white/[0.08] bg-white/[0.025]"
            )}
          >
            <div className={cn("mb-2.5 text-[0.7rem] font-semibold", p.active ? (p.teal ? "text-accent" : "text-primary-light") : "text-muted-foreground-2")}>
              {p.n}
            </div>
            <div
              className={cn(
                "mx-auto mb-3 flex h-[38px] w-[38px] items-center justify-center rounded-[11px]",
                p.active ? (p.teal ? "bg-accent-soft text-accent-light" : "bg-primary-soft text-primary-light") : "bg-white/[0.05] text-muted-foreground"
              )}
            >
              <p.icon className="h-4.5 w-4.5" />
            </div>
            <div className="mb-1 text-[0.92rem] font-semibold text-foreground">{p.label}</div>
            <div className="text-[0.76rem] leading-snug text-muted-foreground-2">{p.desc}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="rounded-[18px] border border-white/[0.08] bg-white/[0.025] p-6"
          >
            <div className="mb-2.5 flex items-baseline gap-2">
              <span className="text-[2.4rem] font-semibold tracking-[-0.03em] tabular-nums" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="text-[0.82rem] text-muted-foreground-2">{s.label}</span>
            </div>
            <div className="mb-1.5 text-[0.82rem] font-semibold text-[#dfe1ec]">{s.title}</div>
            <p className="text-[0.86rem] leading-relaxed text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 text-center sm:grid-cols-2">
        <div>
          <span className="text-[clamp(2.4rem,4vw,3.2rem)] font-semibold tracking-[-0.03em] text-accent-light tabular-nums">
            8.4×
          </span>
          <div className="mt-1.5 text-[0.92rem] text-muted-foreground">Reply rate vs templates</div>
          <div className="mt-0.5 text-[0.78rem] text-muted-foreground-2">Founder-led outbound</div>
        </div>
        <div>
          <span className="text-[clamp(2.4rem,4vw,3.2rem)] font-semibold tracking-[-0.03em] text-foreground tabular-nums">
            11h
          </span>
          <div className="mt-1.5 text-[0.92rem] text-muted-foreground">Saved per operator / week</div>
          <div className="mt-0.5 text-[0.78rem] text-muted-foreground-2">Avg across active users</div>
        </div>
      </div>
    </section>
  );
}
