import * as React from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, Send, ArrowLeft, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { conversations as seedConversations } from "@/data/inbox";
import { initials, sleep } from "@/lib/utils";
import { toast } from "sonner";

const channelColor: Record<string, "primary" | "accent" | "warning"> = {
  "Outbound reply": "primary",
  "Content comment": "accent",
  "Connection request": "warning",
};

export function WorkspacePage() {
  const [filter, setFilter] = React.useState("all");
  const [search, setSearch] = React.useState("");
  const [activeId, setActiveId] = React.useState(seedConversations[0].id);
  const [showThreadOnMobile, setShowThreadOnMobile] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [generating, setGenerating] = React.useState(false);

  const filtered = seedConversations.filter((c) => {
    const matchesFilter = filter === "all" || (filter === "unread" && c.unread) || c.channel === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const active = seedConversations.find((c) => c.id === activeId) ?? seedConversations[0];

  const handleGenerateReply = async () => {
    setGenerating(true);
    await sleep(900);
    setDraft(`Thanks for reaching out, ${active.name.split(" ")[0]} — happy to share more. Does Thursday at 2pm work for a quick call?`);
    setGenerating(false);
  };

  const handleSend = () => {
    if (!draft.trim()) return;
    toast.success("Reply sent");
    setDraft("");
  };

  return (
    <div className="flex h-[calc(100vh-136px)] flex-col overflow-hidden rounded-2xl border border-white/[0.08] lg:flex-row">
      {/* Conversation list */}
      <div className={cn("flex w-full shrink-0 flex-col border-white/[0.08] lg:w-[340px] lg:border-r", showThreadOnMobile && "hidden lg:flex")}>
        <div className="border-b border-white/[0.08] p-4">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations…" className="h-9 pl-9" />
          </div>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
              <TabsTrigger value="unread" className="flex-1">Unread</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveId(c.id);
                setShowThreadOnMobile(true);
              }}
              className={cn(
                "flex w-full items-start gap-3 border-b border-white/[0.05] px-4 py-3.5 text-left transition-colors",
                activeId === c.id ? "bg-primary-soft" : "hover:bg-white/[0.025]"
              )}
            >
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarFallback style={{ background: c.avatarColor }}>{initials(c.name)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[0.88rem] font-semibold text-foreground">{c.name}</span>
                  <span className="shrink-0 text-[0.7rem] text-muted-foreground-2">{c.time}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground-2">{c.title} · {c.company}</p>
                <p className="mt-1 truncate text-[0.8rem] text-muted-foreground">{c.preview}</p>
              </div>
              {c.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-8 text-center text-sm text-muted-foreground">No conversations match.</div>
          )}
        </div>
      </div>

      {/* Thread */}
      <div className={cn("flex flex-1 flex-col", !showThreadOnMobile && "hidden lg:flex")}>
        <div className="flex items-center gap-3 border-b border-white/[0.08] p-4">
          <button onClick={() => setShowThreadOnMobile(false)} className="text-muted-foreground lg:hidden">
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <Avatar className="h-9 w-9">
            <AvatarFallback style={{ background: active.avatarColor }}>{initials(active.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.9rem] font-semibold text-foreground">{active.name}</p>
            <p className="truncate text-xs text-muted-foreground-2">{active.title} · {active.company}</p>
          </div>
          <Badge variant={channelColor[active.channel]}>{active.channel}</Badge>
          <button className="text-muted-foreground">
            <MoreHorizontal className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex flex-col gap-4">
            {active.messages.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn("flex", m.from === "them" ? "justify-start" : "justify-end")}
              >
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-4 py-2.5 text-[0.88rem] leading-relaxed",
                    m.from === "them" && "bg-white/[0.06] text-foreground/90",
                    m.from === "me" && "bg-primary text-white",
                    m.from === "ai" && "border border-accent/25 bg-accent-soft text-foreground"
                  )}
                >
                  {m.from === "ai" && (
                    <div className="mb-1 flex items-center gap-1 text-[0.68rem] font-semibold uppercase tracking-wide text-accent-light">
                      <Sparkles className="h-3 w-3" /> AI draft
                    </div>
                  )}
                  {m.text}
                  <div className={cn("mt-1 text-[0.68rem]", m.from === "me" ? "text-white/60" : "text-muted-foreground-2")}>{m.time}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.08] p-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a reply…"
              rows={2}
              className="min-h-0 resize-none border-0 bg-transparent p-1.5 focus-visible:ring-0"
            />
            <div className="mt-1.5 flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={handleGenerateReply} loading={generating}>
                {!generating && (
                  <>
                    <Sparkles className="h-3.5 w-3.5" /> AI draft reply
                  </>
                )}
              </Button>
              <Button size="sm" onClick={handleSend} disabled={!draft.trim()}>
                Send <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
