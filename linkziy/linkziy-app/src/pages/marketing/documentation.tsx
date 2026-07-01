import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface DocSection {
  title: string;
  items: { slug: string; title: string }[];
}

const nav: DocSection[] = [
  {
    title: "Getting started",
    items: [
      { slug: "quickstart", title: "Quickstart" },
      { slug: "connect-linkedin", title: "Connecting a LinkedIn account" },
      { slug: "account-safety", title: "Account safety & limits" },
    ],
  },
  {
    title: "Outbound engine",
    items: [
      { slug: "building-lists", title: "Building lead lists" },
      { slug: "sequences", title: "Creating AI sequences" },
      { slug: "icp-scoring", title: "ICP & intent scoring" },
    ],
  },
  {
    title: "Inbound engine",
    items: [
      { slug: "content-calendar", title: "Using the content calendar" },
      { slug: "hook-scoring", title: "Understanding hook scores" },
    ],
  },
  {
    title: "Platform",
    items: [
      { slug: "unified-inbox", title: "Unified inbox" },
      { slug: "team-roles", title: "Team roles & permissions" },
      { slug: "api", title: "API & MCP server" },
    ],
  },
];

const content: Record<string, { title: string; badge?: string; body: string[] }> = {
  quickstart: {
    title: "Quickstart",
    badge: "5 min read",
    body: [
      "Linkziy connects to your LinkedIn account, enriches your first lead list, and drafts your first sequence — all inside your first session.",
      "Start by connecting a LinkedIn account from Settings → Connected accounts. Each account runs on its own dedicated proxy, so there's no shared IP risk between accounts.",
      "Once connected, head to Projects to import a lead list or let AI suggest one from a Sales Navigator search URL. From there, generate a sequence and Linkziy handles pacing automatically.",
    ],
  },
  "connect-linkedin": {
    title: "Connecting a LinkedIn account",
    badge: "3 min read",
    body: [
      "Go to Settings → Connected accounts and click Add account. You'll be asked to log in through a secure, isolated browser session — Linkziy never stores your LinkedIn password.",
      "New accounts automatically enter a 2-week warm-up period with reduced daily limits to protect account health, gradually ramping to full capacity.",
    ],
  },
  "account-safety": {
    title: "Account safety & limits",
    badge: "4 min read",
    body: [
      "Every connected account is assigned a dedicated residential proxy and an isolated browser fingerprint, matching how a real user would appear to LinkedIn.",
      "Daily action limits are capped below LinkedIn's known thresholds and adjust automatically based on account age, warm-up status, and recent activity.",
    ],
  },
};

const defaultDoc = content.quickstart;

export function DocumentationPage() {
  const { slug } = useParams();
  const doc = (slug && content[slug]) || defaultDoc;

  React.useEffect(() => window.scrollTo(0, 0), [slug]);

  return (
    <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-[110px] sm:px-8 sm:pt-[140px]">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="flex flex-col gap-6">
            {nav.map((section) => (
              <div key={section.title}>
                <div className="mb-2 px-1 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground-2">
                  {section.title}
                </div>
                <div className="flex flex-col gap-0.5">
                  {section.items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/docs/${item.slug}`}
                      className={cn(
                        "rounded-lg px-3 py-2 text-[0.86rem] transition-colors",
                        (slug ?? "quickstart") === item.slug
                          ? "bg-primary-soft font-medium text-primary-light"
                          : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-2xl">
          <div className="mb-4 flex items-center gap-2.5">
            <h1 className="text-[2rem] font-semibold tracking-[-0.02em] text-foreground">{doc.title}</h1>
            {doc.badge && <Badge variant="primary">{doc.badge}</Badge>}
          </div>
          <div className="flex flex-col gap-4">
            {doc.body.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
            <p className="text-sm text-muted-foreground">
              Still stuck? <Link to="/contact" className="font-semibold text-primary-light hover:underline">Contact support</Link> or
              browse the <Link to="/help" className="font-semibold text-primary-light hover:underline">Help Center</Link>.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
