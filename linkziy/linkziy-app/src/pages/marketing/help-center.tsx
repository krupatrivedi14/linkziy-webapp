import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Send, PenLine, Inbox, CreditCard, Plug, Users, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";
import { Input } from "@/components/ui/input";

const categories = [
  { icon: Send, title: "Outbound & sequences", count: 18, color: "#7c5cff" },
  { icon: PenLine, title: "Content & scheduling", count: 14, color: "#36e2b4" },
  { icon: Inbox, title: "Unified inbox", count: 9, color: "#ffb454" },
  { icon: CreditCard, title: "Billing & plans", count: 11, color: "#ff5d6c" },
  { icon: Plug, title: "Integrations", count: 16, color: "#5b8def" },
  { icon: Users, title: "Team & permissions", count: 7, color: "#e879f9" },
];

const popular = [
  "How do I connect a LinkedIn account safely?",
  "Setting daily connection request limits",
  "Writing your first AI sequence",
  "Understanding hook scores",
  "Migrating from Expandi or HeyReach",
  "Adding teammates and setting roles",
];

export function HelpCenterPage() {
  const [query, setQuery] = React.useState("");
  React.useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div>
      <div className="relative pt-[120px] sm:pt-[150px]">
        <AmbientBlobs />
        <div className="relative z-[2] mx-auto max-w-2xl px-5 text-center sm:px-8">
          <SectionHeading eyebrow="Help center" title="How can we" emphasis="help?" align="center" className="mx-auto mb-8" />
          <div className="relative mx-auto max-w-lg">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, guides, FAQs…"
              className="h-[52px] rounded-2xl pl-11 text-[0.95rem]"
            />
          </div>
        </div>
      </div>

      <section className="relative z-[2] mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <Link
                to="/docs"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:border-white/20"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${c.color}22`, color: c.color }}
                >
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.94rem] font-semibold text-foreground">{c.title}</span>
                  <span className="block text-[0.8rem] text-muted-foreground-2">{c.count} articles</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="mb-5 text-[1.1rem] font-semibold tracking-tight text-foreground">Popular articles</h2>
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08]">
            {popular
              .filter((p) => p.toLowerCase().includes(query.toLowerCase()))
              .map((p, i) => (
                <Link
                  key={p}
                  to="/docs"
                  className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.015] px-5 py-4 text-[0.92rem] text-foreground/85 transition-colors last:border-0 hover:bg-white/[0.03] hover:text-foreground"
                >
                  {p}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground-2" />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
