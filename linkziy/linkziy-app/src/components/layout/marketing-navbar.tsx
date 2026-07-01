import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Magnetic } from "@/components/shared/magnetic";
import { Logo } from "@/components/shared/logo";

const navLinks = [
  { label: "Platform", hash: "engines" },
  { label: "Workflow", hash: "workflow" },
  { label: "Use cases", hash: "usecases" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQ", hash: "faq" },
];

export function MarketingNavbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  const goToSection = (hash: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${hash}`);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={false}
      animate={{
        backgroundColor: scrolled ? "rgba(10,11,16,0.72)" : "rgba(10,11,16,0)",
        borderColor: scrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
      }}
      transition={{ duration: 0.3 }}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 border-b px-4 py-3.5 sm:px-6 lg:px-8"
    >
      <Link to="/" className="flex items-center gap-2.5">
        <Logo />
        <span className="text-[1.12rem] font-semibold tracking-[-0.02em] text-foreground">Linkziy</span>
      </Link>

      <div className="hidden items-center gap-1 lg:flex">
        {navLinks.map((link) =>
          link.to ? (
            <Link
              key={link.label}
              to={link.to}
              className="rounded-lg px-3.5 py-2 text-[0.92rem] font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
            >
              {link.label}
            </Link>
          ) : (
            <button
              key={link.label}
              onClick={() => goToSection(link.hash!)}
              className="rounded-lg px-3.5 py-2 text-[0.92rem] font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
            >
              {link.label}
            </button>
          )
        )}
      </div>

      <div className="hidden items-center gap-2.5 lg:flex">
        <Link
          to="/login"
          className="rounded-lg px-3.5 py-2 text-[0.92rem] font-medium text-foreground/90 transition-colors hover:text-foreground"
        >
          Log in
        </Link>
        <Magnetic>
          <Button asChild size="default">
            <Link to="/register">
              Start free <ArrowRight className="h-3.5 w-3.5 opacity-75" />
            </Link>
          </Button>
        </Magnetic>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-foreground lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="flex flex-col gap-1 pt-16">
          {navLinks.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-white/[0.07] px-5 py-4 text-lg font-medium tracking-tight text-foreground"
                )}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.label}
                onClick={() => goToSection(link.hash!)}
                className="border-b border-white/[0.07] px-5 py-4 text-left text-lg font-medium tracking-tight text-foreground"
              >
                {link.label}
              </button>
            )
          )}
          <div className="mt-4 flex flex-col gap-2.5 px-5">
            <Button variant="secondary" asChild>
              <Link to="/login" onClick={() => setOpen(false)}>
                Log in
              </Link>
            </Button>
            <Button asChild>
              <Link to="/register" onClick={() => setOpen(false)}>
                Start free trial
              </Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </motion.nav>
  );
}
