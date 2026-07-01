import * as React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Calendar, FileText, CreditCard, Settings2, CheckCheck, Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { notifications as seedNotifications } from "@/data/workspace";
import { cn } from "@/lib/utils";

const iconMap = {
  reply: MessageSquare,
  meeting: Calendar,
  content: FileText,
  billing: CreditCard,
  system: Settings2,
};

const colorMap = {
  reply: "#7c5cff",
  meeting: "#36e2b4",
  content: "#ffb454",
  billing: "#ff5d6c",
  system: "#5b8def",
};

export function NotificationsPage() {
  const [items, setItems] = React.useState(seedNotifications);
  const [filter, setFilter] = React.useState("all");

  const filtered = items.filter((n) => filter === "all" || (filter === "unread" && !n.read));
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">{unreadCount} unread notifications.</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </Button>
        )}
      </div>

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-6 w-6" />}
          title="You're all caught up"
          description="No new notifications right now. We'll let you know when something needs your attention."
        />
      ) : (
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {filtered.map((n, i) => {
              const Icon = iconMap[n.type];
              return (
                <motion.button
                  key={n.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => markRead(n.id)}
                  className={cn(
                    "flex w-full items-start gap-3.5 border-b border-white/[0.06] p-4 text-left transition-colors last:border-0 hover:bg-white/[0.02]",
                    !n.read && "bg-white/[0.02]"
                  )}
                >
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `${colorMap[n.type]}22`, color: colorMap[n.type] }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[0.88rem] font-medium text-foreground">{n.title}</p>
                      {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                    </div>
                    <p className="mt-0.5 text-[0.82rem] text-muted-foreground">{n.description}</p>
                    <p className="mt-1 text-xs text-muted-foreground-2">{n.time}</p>
                  </div>
                </motion.button>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
