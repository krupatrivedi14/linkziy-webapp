import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const featured = {
  quote: "We booked more meetings in six weeks on Linkziy than in the previous two quarters combined.",
  name: "Ravi Shankar",
  role: "CRO, Northpeak",
  initials: "RS",
  gradient: "linear-gradient(135deg,#7c5cff,#b09bff)",
};

const testimonials = [
  {
    quote: "The unified inbox alone saved us four hours a week. Everything else is a bonus at this point.",
    name: "Elena Vance",
    role: "Head of RevOps, Helio",
    initials: "EV",
    gradient: "linear-gradient(135deg,#ffb454,#ffd79a)",
  },
  {
    quote:
      "I've tried Taplio, Expandi, Dripify, Waalaxy. Linkziy is the first that doesn't feel like a 2019 tool with AI bolted on.",
    name: "Ana Ortiz",
    role: "Founder · B2B Agency",
    initials: "AO",
    gradient: "linear-gradient(135deg,#ff7a9c,#ffb3c6)",
  },
  {
    quote: "Finally a LinkedIn tool that does inbound AND outbound — and the AI is good enough that prospects actually reply.",
    name: "Priya Shah",
    role: "Recruiter · Calendly",
    initials: "PS",
    gradient: "linear-gradient(135deg,#7af0d2,#36e2b4)",
    teal: true,
  },
];

export function Testimonials() {
  return (
    <section className="relative z-[2] mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-20">
      <SectionHeading
        eyebrow="Customer stories"
        eyebrowColor="#36e2b4"
        title="Real pipeline,"
        emphasis="from LinkedIn."
        emphasisColor="#36e2b4"
        align="center"
        className="mx-auto mb-10"
      />

      {/* Featured quote — full-width banner so it doesn't fight the grid below for balance */}
      <motion.figure
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-4 rounded-[18px] border border-primary/25 bg-gradient-to-br from-[#1c182ccc] to-[#0d0e15] p-7 sm:p-9"
      >
        <div className="mb-3.5 flex gap-0.5 text-warning">
          {Array.from({ length: 5 }).map((_, j) => (
            <Star key={j} className="h-4 w-4 fill-warning" />
          ))}
        </div>
        <blockquote className="mb-5 max-w-2xl text-[1.1rem] leading-relaxed text-[#eef0f6] sm:text-[1.25rem]">
          "{featured.quote}"
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[0.85rem] font-semibold text-[#0a0b10]"
            style={{ background: featured.gradient }}
          >
            {featured.initials}
          </span>
          <span>
            <span className="block text-[0.94rem] font-semibold text-foreground">{featured.name}</span>
            <span className="block text-[0.8rem] text-muted-foreground-2">{featured.role}</span>
          </span>
        </figcaption>
      </motion.figure>

      {/* Even 3-column row — no masonry reflow, so heights stay aligned */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={
              "flex flex-col rounded-[18px] border p-6 " +
              (t.teal
                ? "border-accent/20 bg-gradient-to-b from-[#14201d80] to-[#0d121199]"
                : "border-white/[0.08] bg-white/[0.025]")
            }
          >
            <blockquote className="mb-4.5 flex-1 text-[1rem] leading-relaxed text-[#e7e8f0]">"{t.quote}"</blockquote>
            <figcaption className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.8rem] font-semibold text-[#0a0b10]"
                style={{ background: t.gradient }}
              >
                {t.initials}
              </span>
              <span>
                <span className="block text-[0.88rem] font-semibold text-foreground">{t.name}</span>
                <span className="block text-[0.78rem] text-muted-foreground-2">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
