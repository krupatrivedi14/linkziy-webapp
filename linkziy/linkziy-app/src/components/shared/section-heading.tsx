import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  dotColor = "#7c5cff",
  className,
}: {
  children: React.ReactNode;
  dotColor?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[0.78rem] font-medium uppercase tracking-[0.1em] text-muted-foreground",
        className
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: dotColor, boxShadow: `0 0 10px ${dotColor}` }}
      />
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  eyebrowColor,
  title,
  emphasis,
  emphasisColor = "#7c5cff",
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  eyebrowColor?: string;
  title: string;
  emphasis?: string;
  emphasisColor?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dotColor={eyebrowColor}>{eyebrow}</Eyebrow>}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="text-[clamp(2rem,4.6vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-foreground"
      >
        {title}{" "}
        {emphasis && (
          <span className="text-display" style={{ color: emphasisColor }}>
            {emphasis}
          </span>
        )}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-[clamp(1.05rem,1.5vw,1.2rem)] leading-relaxed text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
