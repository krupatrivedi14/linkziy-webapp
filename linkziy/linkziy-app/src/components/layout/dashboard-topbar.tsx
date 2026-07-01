import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, Menu, LogOut, User, Settings, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { SidebarContent } from "@/components/layout/dashboard-sidebar";
import { useAuth } from "@/context/auth-context";
import { notifications as mockNotifications } from "@/data/workspace";
import { initials } from "@/lib/utils";

const pageTitles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/analytics": "Analytics",
  "/app/workspace": "Workspace",
  "/app/projects": "Projects",
  "/app/team": "Team",
  "/app/integrations": "Integrations",
  "/app/notifications": "Notifications",
  "/app/billing": "Billing",
  "/app/settings": "Settings",
  "/app/profile": "Profile",
};

export function DashboardTopbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const unread = mockNotifications.filter((n) => !n.read).length;
  const title = pageTitles[location.pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/[0.07] bg-background/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-foreground lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0">
          <SidebarContent onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <h1 className="hidden text-[1.05rem] font-semibold tracking-tight text-foreground sm:block">{title}</h1>

      <div className="relative ml-auto w-full max-w-xs sm:ml-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search leads, posts, people…" className="h-10 pl-9" />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            {unread > 0 && (
              <span className="absolute right-2 top-2 flex h-2 w-2 items-center justify-center rounded-full bg-accent" />
            )}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[340px] p-0">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm font-semibold text-foreground">Notifications</span>
            {unread > 0 && (
              <Badge variant="primary" className="text-[0.68rem]">
                {unread} new
              </Badge>
            )}
          </div>
          <DropdownMenuSeparator className="my-0" />
          <div className="max-h-[320px] overflow-y-auto py-1.5">
            {mockNotifications.slice(0, 5).map((n) => (
              <div key={n.id} className={cn("flex gap-2.5 px-4 py-2.5", !n.read && "bg-white/[0.02]")}>
                <span
                  className={cn(
                    "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                    n.read ? "bg-transparent" : "bg-primary"
                  )}
                />
                <div className="min-w-0">
                  <p className="truncate text-[0.83rem] font-medium text-foreground">{n.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{n.description}</p>
                </div>
              </div>
            ))}
          </div>
          <DropdownMenuSeparator className="my-0" />
          <Link
            to="/app/notifications"
            className="block px-4 py-3 text-center text-sm font-medium text-primary-light hover:bg-white/[0.04]"
          >
            View all notifications
          </Link>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg p-1 pr-1 transition-colors hover:bg-white/[0.06]">
            <Avatar className="h-9 w-9">
              <AvatarFallback style={{ background: user?.avatarColor }}>
                {user ? initials(user.name) : "JC"}
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-foreground">{user?.name ?? "Jordan Casey"}</p>
              {user?.plan && (
                <Badge variant="primary" className="px-1.5 py-0 text-[0.62rem]">
                  {user.plan}
                </Badge>
              )}
            </div>
            <p className="text-xs font-normal text-muted-foreground-2">{user?.email ?? "you@linkziy.com"}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/app/profile">
              <User className="h-4 w-4" /> Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/app/settings">
              <Settings className="h-4 w-4" /> Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/app/billing">
              <CreditCard className="h-4 w-4" /> Billing
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            destructive
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            <LogOut className="h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
