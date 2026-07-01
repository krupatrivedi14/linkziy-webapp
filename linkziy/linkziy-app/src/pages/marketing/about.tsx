import * as React from "react";
import { motion } from "framer-motion";
import { Target, Heart, Zap, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";
import { FinalCta } from "@/components/landing/final-cta";

const values = [
  { icon: Target, title: "Outcomes over activity", desc: "We measure success in pipeline and meetings booked, not messages sent." },
  { icon: Zap, title: "Ship fast, ship safe", desc: "Weekly releases, guarded by the same account-safety standards we sell." },
  { icon: Heart, title: "Built by operators", desc: "Every feature starts as something our own founders needed on LinkedIn." },
  { icon: ShieldCheck, title: "Trust is the product", desc: "Your LinkedIn account's health is non-negotiable — always." },
];

const team = [
  { name: "Jordan Casey", role: "Co-founder & CEO", initials: "JC", color: "linear-gradient(135deg,#7c5cff,#b09bff)" },
  { name: "Elena Vance", role: "Co-founder & CTO", initials: "EV", color: "linear-gradient(135deg,#36e2b4,#8af0d4)" },
  { name: "Marcus Webb", role: "Head of Product", initials: "MW", color: "linear-gradient(135deg,#ffb454,#ffd79a)" },
  { name: "Ines Almeida", role: "Head of AI", initials: "IA", color: "linear-gradient(135deg,#ff7a9c,#ffb3c6)" },
];

const stats = [
  ["2026", "Founded"],
  ["2,400+", "Operators"],
  ["12M+", "Actions shipped"],
  ["18", "Team members"],
];

export function AboutPage() {
  React.useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div>
      <div className="relative pt-[120px] sm:pt-[150px]">
        <AmbientBlobs />
        <div className="relative z-[2] mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionHeading
            eyebrow="About Linkziy"
            title="LinkedIn deserves"
            emphasis="better tooling."
            description="We got tired of running six disconnected tools to prospect and post on LinkedIn — so we built the operating system we wished existed."
            align="center"
            className="mx-auto"
          />
        </div>

        <div className="relative z-[2] mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 px-5 sm:grid-cols-4 sm:px-8">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 text-center">
              <div className="text-[1.7rem] font-semibold tracking-[-0.02em] text-foreground">{value}</div>
              <div className="mt-1 text-[0.8rem] text-muted-foreground-2">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="relative z-[2] mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-7 sm:p-10"
        >
          <h2 className="mb-4 text-[1.4rem] font-semibold tracking-tight text-foreground">Our story</h2>
          <p className="mb-4 leading-relaxed text-muted-foreground">
            Linkziy started in a two-person team's shared spreadsheet — the only place tracking which LinkedIn leads
            had replied, which posts were scheduled, and which conversations still needed a follow-up. Nothing
            talked to anything else.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We rebuilt it as a single system: one AI layer, one inbox, one dashboard for both outbound prospecting
            and inbound content. Today that same system runs LinkedIn growth for thousands of founders, agencies,
            and sales teams.
          </p>
        </motion.div>
      </section>

      <section className="relative z-[2] mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading eyebrow="What we believe" title="Principles that shape" emphasis="every release." align="center" className="mx-auto mb-12" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft text-primary-light">
                <v.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-1.5 text-[0.98rem] font-semibold text-foreground">{v.title}</h3>
              <p className="text-[0.86rem] leading-relaxed text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-[2] mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading eyebrow="The team" eyebrowColor="#36e2b4" title="Small team," emphasis="big pipeline." emphasisColor="#36e2b4" align="center" className="mx-auto mb-12" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {team.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 text-center"
            >
              <span
                className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full text-sm font-semibold text-[#0a0b10]"
                style={{ background: t.color }}
              >
                {t.initials}
              </span>
              <div className="text-[0.92rem] font-semibold text-foreground">{t.name}</div>
              <div className="mt-0.5 text-[0.78rem] text-muted-foreground-2">{t.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
