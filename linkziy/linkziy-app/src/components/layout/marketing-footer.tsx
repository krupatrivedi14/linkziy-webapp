import { Link } from "react-router-dom";
import { Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/shared/logo";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Outbound engine", to: "/#engines" },
      { label: "Inbound engine", to: "/#engines" },
      { label: "Linkziy AI", to: "/#ai" },
      { label: "Unified inbox", to: "/#workflow" },
      { label: "Analytics", to: "/#workflow" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For founders", to: "/#usecases" },
      { label: "For agencies", to: "/#usecases" },
      { label: "For sales teams", to: "/#usecases" },
      { label: "For recruiters", to: "/#usecases" },
      { label: "For creators", to: "/#usecases" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Help center", to: "/help" },
      { label: "Documentation", to: "/docs" },
      { label: "Contact", to: "/contact" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-background to-[#0c0d15] px-4 pb-10 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <Link to="/" className="mb-4 flex items-center gap-2.5">
            <Logo />
            <span className="text-[1.12rem] font-semibold tracking-[-0.02em] text-foreground">Linkziy</span>
          </Link>
          <p className="mb-5 max-w-[300px] text-[0.92rem] leading-relaxed text-muted-foreground-2">
            The operating system for LinkedIn growth. Outbound prospecting and inbound content, one intelligent
            workspace.
          </p>
          <div className="flex gap-2.5">
            {[Linkedin, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] text-muted-foreground transition-colors hover:bg-white/[0.1]"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground-2">
              {col.title}
            </div>
            <div className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3.5 border-t border-white/[0.07] pt-6">
        <span className="text-[0.84rem] text-muted-foreground-2">© 2026 Linkziy. Built for LinkedIn growth.</span>
        <div className="flex flex-wrap gap-4.5">
          {["Privacy", "Terms", "GDPR", "Status"].map((item) => (
            <a key={item} href="#" className="text-[0.84rem] text-muted-foreground-2 transition-colors hover:text-muted-foreground">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
