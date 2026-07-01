import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const rows: { label: string; linkziy: string | boolean; heyreach: string | boolean; expandi: string | boolean }[] = [
  { label: "Starting price", linkziy: "$39 / mo", heyreach: "$79 / mo", expandi: "$99 / seat" },
  { label: "Outbound + AI content", linkziy: true, heyreach: "Outreach only", expandi: "Outreach only" },
  { label: "Multi-account", linkziy: "Unlimited", heyreach: "Core strength", expandi: "$495 / 5" },
  { label: "Unified inbox + AI replies", linkziy: true, heyreach: false, expandi: false },
  { label: "White-label reports", linkziy: true, heyreach: "+$500 each", expandi: "Enterprise" },
  { label: "Native MCP server", linkziy: true, heyreach: false, expandi: false },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="mx-auto h-[18px] w-[18px] text-accent-light" strokeWidth={2.5} />;
  if (value === false) return <X className="mx-auto h-4 w-4 text-white/25" strokeWidth={2.5} />;
  return <span className="text-[0.85rem] text-muted-foreground">{value}</span>;
}

export function Comparison() {
  return (
    <section className="relative z-[2] mx-auto max-w-[1100px] px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Why teams switch"
        title="Two tools, or"
        emphasis="just one."
        description="Stitch together a multi-account outreach tool and a separate content scheduler — or run the whole Growth OS in one place."
        align="center"
        className="mx-auto"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 overflow-x-auto rounded-[20px] border border-white/[0.09]"
      >
        <div className="min-w-[640px] bg-gradient-to-b from-[#141520b3] to-[#0d0e15d9]">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center border-b border-white/[0.08] px-5 py-4.5">
            <span />
            <span className="rounded-[10px] border border-primary/30 bg-primary-soft py-2 text-center text-[0.95rem] font-bold text-foreground">
              Linkziy
            </span>
            <span className="text-center text-[0.92rem] font-semibold text-muted-foreground">HeyReach</span>
            <span className="text-center text-[0.92rem] font-semibold text-muted-foreground">Expandi</span>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={cn(
                "grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center border-b border-white/[0.06] px-5 py-4 last:border-0",
                i % 2 === 0 && "bg-primary/[0.025]"
              )}
            >
              <span className="text-[0.88rem] text-[#cdd0db]">{r.label}</span>
              <span className="text-center"><Cell value={r.linkziy} /></span>
              <span className="text-center"><Cell value={r.heyreach} /></span>
              <span className="text-center"><Cell value={r.expandi} /></span>
            </div>
          ))}
        </div>
      </motion.div>
      <p className="mt-4 text-center text-[0.82rem] text-muted-foreground-2">Honest side-by-side · updated 2026</p>
    </section>
  );
}
