import * as React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Inbox,
  Layers,
  Users,
  Plug,
  Settings,
  CreditCard,
  Bell,
  ChevronsUpDown,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const mainNav = [
  { label: "Dashboard", to: "/app", icon: LayoutDashboard, end: true },
  { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
  { label: "Workspace", to: "/app/workspace", icon: Inbox },
  { label: "Projects", to: "/app/projects", icon: Layers },
];

const teamNav = [
  { label: "Team", to: "/app/team", icon: Users },
  { label: "Integrations", to: "/app/integrations", icon: Plug },
];

const accountNav = [
  { label: "Notifications", to: "/app/notifications", icon: Bell },
  { label: "Billing", to: "/app/billing", icon: CreditCard },
  { label: "Settings", to: "/app/settings", icon: Settings },
];

const accounts = [
  { name: "Founder account", handle: "/in/jordan-casey", active: true },
  { name: "Company page", handle: "/company/linkziy", active: false },
  { name: "Sales account", handle: "/in/jc-sales", active: false },
];

function NavSection({
  title,
  items,
  onNavigate,
}: {
  title?: string;
  items: { label: string; to: string; icon: React.ElementType; end?: boolean }[];
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      {title && (
        <div className="mb-1.5 mt-3 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground-2">
          {title}
        </div>
      )}
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[0.88rem] font-medium transition-colors",
              isActive
                ? "bg-primary-soft text-primary-light"
                : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
            )
          }
        >
          <item.icon className="h-[18px] w-[18px] shrink-0" />
          {item.label}
        </NavLink>
      ))}
    </div>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const [activeAccount, setActiveAccount] = React.useState(accounts[0].name);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pb-5 pt-5">
        <Logo />
        <span className="text-[1.08rem] font-semibold tracking-[-0.02em] text-foreground">Linkziy</span>
      </div>

      <div className="px-3 pb-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-[0.65rem] font-bold text-white">
                {activeAccount[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.84rem] font-medium text-foreground">{activeAccount}</span>
                <span className="block truncate text-[0.72rem] text-muted-foreground-2">3 accounts</span>
              </span>
              <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[230px]">
            <DropdownMenuLabel>LinkedIn accounts</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {accounts.map((acc) => (
              <DropdownMenuItem key={acc.name} onClick={() => setActiveAccount(acc.name)}>
                <span className="flex-1">
                  <span className="block text-[0.86rem]">{acc.name}</span>
                  <span className="block text-xs text-muted-foreground-2">{acc.handle}</span>
                </span>
                {activeAccount === acc.name && <Check className="h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <NavSection items={mainNav} onNavigate={onNavigate} />
        <NavSection title="Team" items={teamNav} onNavigate={onNavigate} />
        <NavSection title="Account" items={accountNav} onNavigate={onNavigate} />
      </nav>

      <div className="border-t border-white/[0.07] p-4">
        <div className="rounded-xl border border-primary/20 bg-primary-soft p-3.5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-primary-light">AI credits</span>
            <span className="text-muted-foreground">800 / 1,000</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-[#7c5cff] to-[#a48bff]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-white/[0.07] bg-surface lg:flex">
      <SidebarContent />
    </aside>
  );
}
