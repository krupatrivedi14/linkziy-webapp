import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Star } from "lucide-react";
import { Magnetic } from "@/components/shared/magnetic";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const avatarStack = ["#7c5cff", "#36e2b4", "#ffb454", "#ff7a9c"];

export function Hero() {
  return (
    <section className="relative z-[2] mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-[120px] sm:px-8 sm:pb-24 sm:pt-[150px] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-[180px]">
      <AmbientBlobs />

      <div className="relative z-[2] min-w-0">
        <motion.div
          {...fadeUp(0)}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3.5 pr-1.5 text-[0.8rem] font-medium text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#36e2b4]" />
          The LinkedIn Growth OS
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-[0.02em] text-primary-light">
            New · AI v2
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.08)}
          className="mb-5 text-[clamp(2.7rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#f7f7fb]"
        >
          Outbound and inbound,
          <br />
          finally one <span className="text-display text-accent">moving</span> system.
        </motion.h1>

        <motion.p
          {...fadeUp(0.15)}
          className="mb-8 max-w-[520px] text-[clamp(1.05rem,1.5vw,1.2rem)] leading-relaxed text-muted-foreground"
        >
          Linkziy runs your LinkedIn prospecting and your content engine from a single dashboard — enriching leads,
          writing in your voice, and replying in seconds. One subscription instead of six tabs.
        </motion.p>

        <motion.div {...fadeUp(0.22)} className="mb-9 flex flex-wrap gap-3">
          <Magnetic>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-[13px] border border-white/[0.14] bg-gradient-to-br from-[#8a6bff] to-[#7c5cff] px-6 py-[15px] text-[1rem] font-semibold text-white shadow-[0_12px_36px_rgba(124,92,255,0.42)] transition hover:brightness-110"
            >
              Start free — no card <ArrowRight className="h-4 w-4 opacity-75" />
            </Link>
          </Magnetic>
          <a
            href="#workflow"
            className="inline-flex items-center gap-2.5 rounded-[13px] border border-white/[0.12] bg-white/[0.04] px-6 py-[15px] text-[1rem] font-medium text-[#eef0f6] transition hover:border-white/20 hover:bg-white/[0.08]"
          >
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/10">
              <Play className="h-2.5 w-2.5 fill-white text-white" />
            </span>
            Watch the 2-min tour
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2.5">
            <div className="flex">
              {avatarStack.map((c, i) => (
                <span
                  key={c}
                  className="h-[30px] w-[30px] rounded-full border-2 border-background"
                  style={{ background: `linear-gradient(135deg, ${c}, #ffffff40)`, marginLeft: i === 0 ? 0 : -9 }}
                />
              ))}
            </div>
            <div className="text-[0.84rem] leading-tight text-muted-foreground">
              <div className="flex items-center gap-1 font-semibold text-foreground">
                <span className="flex text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-warning text-warning" />
                  ))}
                </span>
                4.9
              </div>
              from 2,400+ operators
            </div>
          </div>
          <div className="h-[34px] w-px bg-white/10" />
          <div className="text-[0.84rem] leading-tight text-muted-foreground">
            <div className="font-semibold text-foreground">12M+ actions</div>
            zero account suspensions
          </div>
        </motion.div>
      </div>

      <ProductVisualization />
    </section>
  );
}

function ProductVisualization() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-[2] min-w-0"
    >
      <div
        aria-hidden
        className="absolute -inset-x-[8%] -inset-y-[14%] -z-10 blur-[10px]"
        style={{ background: "radial-gradient(closest-side, rgba(124,92,255,.22), transparent 72%)" }}
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-[#1a1b26eb] to-[#101019f5] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4.5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <div className="flex items-center gap-1.5 text-[0.78rem] font-medium text-muted-foreground-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent shadow-[0_0_8px_#36e2b4]" />
            Growth OS · live
          </div>
        </div>

        <div className="p-4.5">
          <div className="mb-4 grid grid-cols-3 gap-2.5">
            <MiniStat label="Replies" value="412" trend="↑ 38%" />
            <MiniStat label="Meetings" value="28" trend="↑ 12" />
            <MiniStat label="Pipeline" value="$1.4M" trend="↑ $420k" highlighted />
          </div>

          <div className="mb-4 flex h-24 items-end gap-1.5 rounded-[13px] border border-white/[0.06] bg-white/[0.02] p-3">
            {[38, 52, 44, 68, 49, 74, 61, 82, 58, 90, 71, 96].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 rounded-sm bg-gradient-to-t from-primary/70 to-accent/70"
              />
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <EngineRow label="Outbound engine" pct={78} color="#7c5cff" note="312 leads sequenced" />
            <EngineRow label="Inbound engine" pct={64} color="#36e2b4" note="6 posts scheduled" />
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute -bottom-6 -left-8 z-[3] hidden w-[190px] p-3.5 sm:block"
      >
        <div className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-wide text-accent-light">AI draft ready</div>
        <p className="text-[0.8rem] leading-snug text-foreground/90">"Happy to send a calendar link — Thursday 2pm?"</p>
      </motion.div>
    </motion.div>
  );
}

function MiniStat({ label, value, trend, highlighted }: { label: string; value: string; trend: string; highlighted?: boolean }) {
  return (
    <div
      className={
        highlighted
          ? "rounded-[13px] border border-primary/30 bg-gradient-to-br from-primary/[0.18] to-primary/[0.04] p-3"
          : "rounded-[13px] border border-white/[0.06] bg-white/[0.03] p-3"
      }
    >
      <div className={`mb-1.5 text-[0.66rem] uppercase tracking-wide ${highlighted ? "text-primary-light" : "text-muted-foreground-2"}`}>
        {label}
      </div>
      <div className="text-[1.4rem] font-semibold tracking-tight text-foreground">{value}</div>
      <div className={`mt-0.5 text-[0.7rem] font-semibold ${highlighted ? "text-primary-light" : "text-accent-light"}`}>{trend}</div>
    </div>
  );
}

function EngineRow({ label, pct, color, note }: { label: string; pct: number; color: string; note: string }) {
  return (
    <div className="rounded-[13px] border border-white/[0.06] bg-white/[0.02] p-3">
      <div className="mb-2 flex items-center justify-between text-[0.78rem]">
        <span className="font-medium text-foreground/90">{label}</span>
        <span className="text-muted-foreground-2">{note}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}
