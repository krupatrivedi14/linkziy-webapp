import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Target, PenSquare, Send, LineChart } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Search,
    title: "Collect leads",
    description: "Pull prospects from Sales Navigator searches, post engagers, group members, or a custom URL list.",
    visual: "collect",
  },
  {
    icon: Sparkles,
    title: "Enrich contacts",
    description: "AI enriches every profile with company data, tech stack, funding stage, and recent post activity.",
    visual: "enrich",
  },
  {
    icon: Target,
    title: "Score ICP & intent",
    description: "Every lead gets an ICP-fit and intent score, so your team focuses on who's actually ready.",
    visual: "score",
  },
  {
    icon: PenSquare,
    title: "Write sequences",
    description: "AI drafts multi-step sequences personalized to each prospect's profile — not a shared template.",
    visual: "write",
  },
  {
    icon: Send,
    title: "Publish content",
    description: "Schedule posts across accounts with hook scoring and best-time recommendations built in.",
    visual: "publish",
  },
  {
    icon: LineChart,
    title: "Measure pipeline",
    description: "Attribute every reply and meeting back to the sequence or post that drove it — real ROI, not guesses.",
    visual: "measure",
  },
];

export function Workflow() {
  const [active, setActive] = React.useState(0);
  const step = steps[active];

  React.useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="workflow" className="relative z-[2] mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="How it works"
        eyebrowColor="#36e2b4"
        title="From cold list to"
        emphasis="booked meeting."
        emphasisColor="#36e2b4"
        description="Six steps, one continuous workflow — no exporting to a spreadsheet, no context switching between tools."
        align="center"
        className="mx-auto"
      />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr] lg:gap-10">
        <div className="flex flex-col gap-1.5">
          {steps.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setActive(i)}
              className={cn(
                "flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all",
                active === i
                  ? "border-primary/30 bg-primary-soft"
                  : "border-transparent hover:bg-white/[0.03]"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[0.78rem] font-bold",
                  active === i ? "bg-primary text-white" : "bg-white/[0.06] text-muted-foreground"
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className={cn("block text-[0.94rem] font-semibold", active === i ? "text-foreground" : "text-foreground/80")}>
                  {s.title}
                </span>
                {active === i && (
                  <motion.span
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-1 block text-[0.82rem] leading-relaxed text-muted-foreground"
                  >
                    {s.description}
                  </motion.span>
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="glass-panel relative min-h-[420px] overflow-hidden p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.visual}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="flex h-full flex-col"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft text-primary-light">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="text-[1.05rem] font-semibold text-foreground">{step.title}</span>
              </div>
              <WorkflowVisual visual={step.visual} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function WorkflowVisual({ visual }: { visual: string }) {
  const rows = {
    collect: ["Priya Raman · VP Growth · Northpeak", "Daniel Cho · Head of Sales · Brevix", "Maya Okafor · Founder · Stride"],
    enrich: ["Company · 40–200 employees · Series B", "Tech stack · HubSpot, Segment, Linear", "Recent post · \"Scaling growth without…\""],
    score: ["ICP fit 92% · Intent: High", "ICP fit 81% · Intent: Medium", "ICP fit 74% · Intent: Medium"],
    write: ["Step 1 · Connection request", "Step 2 · Value-first opener", "Step 3 · Case study follow-up", "Step 4 · Soft break-up"],
    publish: ["Mon 8:10am · Text post · Hook 92", "Wed 9:00am · Carousel · Hook 88", "Thu 7:45am · Text post · Hook 81"],
    measure: ["412 replies this quarter", "28 meetings booked", "$1.4M pipeline attributed"],
  }[visual]!;

  return (
    <div className="flex flex-1 flex-col justify-center gap-2.5">
      {rows.map((r, i) => (
        <motion.div
          key={r}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3.5"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span className="text-[0.88rem] text-foreground/85">{r}</span>
        </motion.div>
      ))}
    </div>
  );
}
