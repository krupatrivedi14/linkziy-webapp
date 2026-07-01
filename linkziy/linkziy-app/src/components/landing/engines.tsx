import { motion } from "framer-motion";
import { Search, Sparkles, Send, Calendar, PenLine, BarChart3, Check } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const outboundPoints = [
  { icon: Search, text: "Sales Navigator-grade search & list building" },
  { icon: Sparkles, text: "AI enrichment: company, tech stack, recent posts" },
  { icon: Send, text: "Multi-step sequences that read human, not templated" },
];

const inboundPoints = [
  { icon: PenLine, text: "AI drafts posts, carousels & articles in your voice" },
  { icon: Calendar, text: "Visual content calendar with best-time scheduling" },
  { icon: BarChart3, text: "Hook scoring predicts performance before you post" },
];

export function Engines() {
  return (
    <section id="engines" className="relative z-[2] mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Two engines, one OS"
        title="Everything runs through"
        emphasis="one dashboard."
        description="Stop stitching together an outreach tool and a content scheduler. Linkziy runs both engines on shared data, so every touchpoint compounds."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <EngineCard
          badge="Outbound engine"
          badgeColor="#c3b4ff"
          dotColor="#7c5cff"
          title="Prospecting that scales without a spreadsheet."
          points={outboundPoints}
          borderColor="rgba(124,92,255,.24)"
          gradient="linear-gradient(135deg, rgba(28,24,44,.75), rgba(15,15,24,.75))"
          stat={{ value: "8.4×", label: "reply rate vs. templates" }}
          delay={0}
        />
        <EngineCard
          badge="Inbound engine"
          badgeColor="#7af0d2"
          dotColor="#36e2b4"
          title="Content that turns followers into pipeline."
          points={inboundPoints}
          borderColor="rgba(54,226,180,.22)"
          gradient="linear-gradient(135deg, rgba(20,32,29,.6), rgba(13,18,17,.75))"
          stat={{ value: "92%", label: "hook-score accuracy" }}
          delay={0.1}
        />
      </div>
    </section>
  );
}

interface EngineCardProps {
  badge: string;
  badgeColor: string;
  dotColor: string;
  title: string;
  points: { icon: React.ElementType; text: string }[];
  borderColor: string;
  gradient: string;
  stat: { value: string; label: string };
  delay: number;
}

function EngineCard({ badge, badgeColor, dotColor, title, points, borderColor, gradient, stat, delay }: EngineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-[22px] border p-7 sm:p-9"
      style={{ borderColor, background: gradient }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-2xl"
        style={{ background: `radial-gradient(closest-side, ${dotColor}33, transparent)` }}
      />
      <div
        className="relative mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.06em]"
        style={{ borderColor, color: badgeColor, background: `${dotColor}18` }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: dotColor, boxShadow: `0 0 8px ${dotColor}` }} />
        {badge}
      </div>
      <h3 className="relative mb-6 text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-[1.7rem]">
        {title}
      </h3>
      <ul className="relative mb-7 flex flex-col gap-3.5">
        {points.map((p) => (
          <li key={p.text} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-foreground/85">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              style={{ background: `${dotColor}22`, color: dotColor }}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            {p.text}
          </li>
        ))}
      </ul>
      <div className="relative flex items-baseline gap-2 border-t pt-5" style={{ borderColor: "rgba(255,255,255,.08)" }}>
        <span className="text-[1.9rem] font-semibold tracking-[-0.02em]" style={{ color: dotColor }}>
          {stat.value}
        </span>
        <span className="text-[0.82rem] text-muted-foreground-2">{stat.label}</span>
      </div>
    </motion.div>
  );
}
