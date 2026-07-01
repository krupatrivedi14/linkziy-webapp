import { Outlet } from "react-router-dom";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";

export function MarketingLayout() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-background text-foreground">
      <MarketingNavbar />
      <main>
        <Outlet />
      </main>
      <MarketingFooter />
    </div>
  );
}
