import * as React from "react";
import { motion } from "framer-motion";
import {
  Plus,
  MoreHorizontal,
  Sparkles,
  Calendar as CalendarIcon,
  FileText,
  Layers,
} from "lucide-react";
import { cn, initials } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sequences, leads, pipelineSummary, type LeadStage } from "@/data/leads";
import { contentPosts, calendarWeeks } from "@/data/content";
import { toast } from "sonner";
import { sleep } from "@/lib/utils";

const statusVariant: Record<string, "accent" | "warning" | "outline" | "default"> = {
  Active: "accent",
  Paused: "warning",
  Draft: "outline",
  Completed: "default",
};

const postStatusVariant: Record<string, "accent" | "primary" | "outline"> = {
  Published: "accent",
  Scheduled: "primary",
  Draft: "outline",
};

const stageColors: Record<LeadStage, string> = {
  New: "#9b9eb0",
  Enriched: "#5b8def",
  Sequenced: "#7c5cff",
  Replied: "#ffb454",
  Meeting: "#36e2b4",
  Won: "#7af0d2",
};

export function ProjectsPage() {
  const [tab, setTab] = React.useState("sequences");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [creating, setCreating] = React.useState(false);
  const [name, setName] = React.useState("");

  const handleCreate = async () => {
    setCreating(true);
    await sleep(700);
    setCreating(false);
    setDialogOpen(false);
    setName("");
    toast.success(tab === "content" ? "Draft post created" : "Sequence created");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sequences, content, and your live lead pipeline.</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4" /> {tab === "content" ? "New post" : tab === "leads" ? "Add lead" : "New sequence"}
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="sequences" className="gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Sequences</TabsTrigger>
          <TabsTrigger value="content" className="gap-1.5"><FileText className="h-3.5 w-3.5" /> Content</TabsTrigger>
          <TabsTrigger value="leads" className="gap-1.5"><Layers className="h-3.5 w-3.5" /> Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="sequences">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sequences.map((seq, i) => (
              <motion.div key={seq.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="h-full">
                  <CardContent className="p-5">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <Badge variant={statusVariant[seq.status]}>{seq.status}</Badge>
                      <button className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                    <h3 className="mb-1 text-[0.96rem] font-semibold leading-snug text-foreground">{seq.name}</h3>
                    <p className="mb-4 text-xs text-muted-foreground-2">{seq.steps} steps · updated {seq.updated}</p>
                    <div className="mb-3 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-[1.05rem] font-semibold text-foreground">{seq.leads}</div>
                        <div className="text-[0.68rem] text-muted-foreground-2">Leads</div>
                      </div>
                      <div>
                        <div className="text-[1.05rem] font-semibold text-primary-light">{seq.replyRate}%</div>
                        <div className="text-[0.68rem] text-muted-foreground-2">Replies</div>
                      </div>
                      <div>
                        <div className="text-[1.05rem] font-semibold text-accent-light">{seq.meetingRate}%</div>
                        <div className="text-[0.68rem] text-muted-foreground-2">Meetings</div>
                      </div>
                    </div>
                    <Progress value={seq.replyRate * 2.5} />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="content">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
            <Card className="h-fit">
              <CardContent className="p-5">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CalendarIcon className="h-4 w-4 text-primary-light" /> June calendar
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {calendarWeeks.flat().map((v, i) => (
                    <div
                      key={i}
                      className={cn(
                        "aspect-square rounded-md",
                        v === 0 && "bg-white/[0.03]",
                        v === 1 && "bg-primary/50",
                        v === 2 && "bg-accent/50",
                        v === 3 && "bg-gradient-to-br from-primary/60 to-accent/60"
                      )}
                    />
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary/60" /> Outbound-tagged</div>
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent/60" /> Inbound content</div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3">
              {contentPosts.map((post, i) => (
                <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Card>
                    <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <Badge variant={postStatusVariant[post.status]}>{post.status}</Badge>
                          <span className="text-xs text-muted-foreground-2">{post.type}</span>
                          <span className="text-xs text-muted-foreground-2">· {post.account}</span>
                        </div>
                        <p className="mb-1 line-clamp-1 text-[0.92rem] font-medium text-foreground">{post.title}</p>
                        <p className="line-clamp-1 text-xs text-muted-foreground-2">{post.excerpt}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 text-right sm:flex-col sm:items-end sm:gap-1">
                        <div className="text-xs text-muted-foreground-2">{post.scheduledFor}</div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-accent-light">Hook {post.hookScore}</span>
                          {post.views && <span className="text-xs text-muted-foreground-2">· {post.views}</span>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="leads">
          <div className="grid grid-cols-1 gap-3.5 overflow-x-auto pb-2 sm:grid-cols-2 lg:flex lg:gap-3.5">
            {pipelineSummary.map((col) => (
              <div key={col.stage} className="flex flex-col gap-2.5 lg:w-[240px] lg:shrink-0">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <span className="h-2 w-2 rounded-full" style={{ background: stageColors[col.stage] }} />
                    {col.stage}
                  </div>
                  <span className="text-xs text-muted-foreground-2">{col.count}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {leads
                    .filter((l) => l.stage === col.stage)
                    .map((lead) => (
                      <Card key={lead.id} className="bg-white/[0.02]">
                        <CardContent className="flex items-center gap-2.5 p-3.5">
                          <Avatar className="h-8 w-8 shrink-0">
                            <AvatarFallback style={{ background: lead.avatarColor }}>{initials(lead.name)}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.8rem] font-medium text-foreground">{lead.name}</p>
                            <p className="truncate text-[0.7rem] text-muted-foreground-2">{lead.company}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  {leads.filter((l) => l.stage === col.stage).length === 0 && (
                    <div className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-muted-foreground-2">
                      No leads yet
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{tab === "content" ? "Create a new post" : tab === "leads" ? "Add a lead" : "Create a new sequence"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="proj-name">{tab === "content" ? "Post title" : tab === "leads" ? "Lead name" : "Sequence name"}</Label>
            <Input id="proj-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Series B founders — cold open" autoFocus />
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate} loading={creating}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
