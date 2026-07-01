import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  accent?: "primary" | "accent" | "warning" | "destructive";
  index?: number;
}

const accentMap = {
  primary: "from-primary/25 to-primary/5 text-primary-light border-primary/25",
  accent: "from-accent/25 to-accent/5 text-accent-light border-accent/25",
  warning: "from-warning/25 to-warning/5 text-warning border-warning/25",
  destructive: "from-destructive/25 to-destructive/5 text-destructive-light border-destructive/25",
};

export function StatCard({ label, value, change, changeLabel, icon, accent = "primary", index = 0 }: StatCardProps) {
  const positive = (change ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="relative overflow-hidden p-5">
        {icon && (
          <div
            className={cn(
              "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-gradient-to-br",
              accentMap[accent]
            )}
          >
            {icon}
          </div>
        )}
        <div className="text-[0.8rem] font-medium text-muted-foreground">{label}</div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[1.85rem] font-semibold tracking-tight text-foreground">{value}</span>
          {typeof change === "number" && (
            <span
              className={cn(
                "flex items-center gap-0.5 text-xs font-semibold",
                positive ? "text-accent-light" : "text-destructive-light"
              )}
            >
              {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
              {Math.abs(change)}%
            </span>
          )}
        </div>
        {changeLabel && <div className="mt-1 text-xs text-muted-foreground/80">{changeLabel}</div>}
      </Card>
    </motion.div>
  );
}
