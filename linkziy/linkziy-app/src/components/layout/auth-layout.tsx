import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      <div className="relative flex flex-col justify-between overflow-hidden px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
        <AmbientBlobs />
        <Link to="/" className="relative z-10 flex items-center gap-2.5">
          <Logo />
          <span className="text-[1.12rem] font-semibold tracking-[-0.02em] text-foreground">Linkziy</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto w-full max-w-sm"
        >
          <h1 className="text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground">{title}</h1>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>

        <div className="relative z-10 h-4" />
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#141520] to-[#0a0b10] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          aria-hidden
          className="absolute inset-0 grid-pattern opacity-40"
          style={{ maskImage: "radial-gradient(circle at 50% 40%, black, transparent 75%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-120px] h-[520px] w-[520px] animate-blob blur-[10px]"
          style={{ background: "radial-gradient(closest-side, rgba(124,92,255,.3), rgba(124,92,255,0) 70%)" }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[0.78rem] font-medium text-muted-foreground">
            The LinkedIn Growth OS
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-[1.5rem] font-medium leading-snug tracking-[-0.01em] text-foreground">
            "We booked more meetings in six weeks on Linkziy than in the previous two quarters combined."
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#7c5cff] to-[#36e2b4] text-sm font-semibold text-white">
              RS
            </span>
            <div>
              <div className="text-sm font-medium text-foreground">Ravi Shankar</div>
              <div className="text-xs text-muted-foreground-2">CRO, Northpeak</div>
            </div>
            <div className="ml-auto flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
          {[
            ["412", "Replies / mo"],
            ["28", "Meetings / mo"],
            ["$1.4M", "Pipeline"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-xl font-semibold text-foreground">{value}</div>
              <div className="mt-0.5 text-xs text-muted-foreground-2">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
