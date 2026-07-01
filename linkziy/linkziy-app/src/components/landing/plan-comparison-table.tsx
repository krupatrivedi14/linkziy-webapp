import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { plans } from "@/data/plans";
import { planComparison, type ComparisonValue } from "@/data/plan-comparison";

function Cell({ value }: { value: ComparisonValue }) {
  if (value === true) return <Check className="mx-auto h-[18px] w-[18px] text-accent-light" strokeWidth={2.5} />;
  if (value === false) return <Minus className="mx-auto h-4 w-4 text-white/25" strokeWidth={2.5} />;
  return <span className="text-[0.85rem] text-foreground/85">{value}</span>;
}

export function PlanComparisonTable() {
  return (
    <div className="mt-16">
      <h3 className="mb-6 text-center text-[1.3rem] font-semibold tracking-tight text-foreground">
        Compare all features
      </h3>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="overflow-x-auto rounded-[20px] border border-white/[0.09]"
      >
        <div className="min-w-[720px] bg-gradient-to-b from-[#141520b3] to-[#0d0e15d9]">
          <div className="sticky top-0 grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center gap-2 border-b border-white/[0.08] bg-[#101119]/95 px-5 py-4 backdrop-blur">
            <span className="text-sm font-semibold text-muted-foreground">Features</span>
            {plans.map((p) => (
              <span
                key={p.id}
                className={cn(
                  "rounded-[10px] py-2 text-center text-[0.9rem] font-bold",
                  p.featured ? "border border-primary/30 bg-primary-soft text-foreground" : "text-muted-foreground"
                )}
              >
                {p.name}
              </span>
            ))}
          </div>

          {planComparison.map((cat) => (
            <div key={cat.category}>
              <div className="bg-white/[0.02] px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground-2">
                {cat.category}
              </div>
              {cat.rows.map((row, i) => (
                <div
                  key={row.label}
                  className={cn(
                    "grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center gap-2 border-b border-white/[0.06] px-5 py-3.5 last:border-0",
                    i % 2 === 0 && "bg-primary/[0.02]"
                  )}
                >
                  <span className="text-[0.86rem] text-[#cdd0db]">{row.label}</span>
                  {row.values.map((v, idx) => (
                    <span key={idx} className="text-center">
                      <Cell value={v} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
