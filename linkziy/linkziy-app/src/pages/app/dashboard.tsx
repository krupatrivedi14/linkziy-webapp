import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { MessageSquare, Calendar, DollarSign, Sparkles, ArrowRight, Plus } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { pipelineTrend } from "@/data/analytics";
import { leads } from "@/data/leads";
import { contentPosts } from "@/data/content";
import { conversations } from "@/data/inbox";
import { chartTooltipStyle, chartColors } from "@/lib/chart-config";
import { initials } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";

export function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "there";
  const recentLeads = leads.slice(0, 4);
  const recentActivity = conversations.slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Welcome back, {firstName} 👋</h1>
          <p className="mt-1 text-sm text-muted-foreground">Here's how your LinkedIn pipeline is moving this week.</p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" asChild>
            <Link to="/app/projects">
              <Plus className="h-4 w-4" /> New sequence
            </Link>
          </Button>
          <Button asChild>
            <Link to="/app/projects">
              <Sparkles className="h-4 w-4" /> Draft a post
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Replies this month" value="412" change={38} changeLabel="vs. last month" icon={<MessageSquare className="h-5 w-5" />} accent="primary" index={0} />
        <StatCard label="Meetings booked" value="28" change={12} changeLabel="vs. last month" icon={<Calendar className="h-5 w-5" />} accent="accent" index={1} />
        <StatCard label="Pipeline generated" value="$1.4M" change={43} changeLabel="vs. last month" icon={<DollarSign className="h-5 w-5" />} accent="warning" index={2} />
        <StatCard label="AI credits used" value="800 / 1,000" icon={<Sparkles className="h-5 w-5" />} accent="destructive" index={3} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Pipeline over time</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">Replies, meetings & pipeline value</p>
            </div>
            <Badge variant="primary">Last 6 months</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pipelineTrend} margin={{ left: -20, top: 4 }}>
                  <defs>
                    <linearGradient id="pipelineFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartColors.primary} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={chartColors.primary} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={chartColors.grid} vertical={false} />
                  <XAxis dataKey="date" stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip {...chartTooltipStyle} />
                  <Area type="monotone" dataKey="replies" stroke={chartColors.primary} fill="url(#pipelineFill)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engine activity</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">Outbound engine</span>
                <span className="text-muted-foreground-2">78%</span>
              </div>
              <Progress value={78} />
              <p className="mt-2 text-xs text-muted-foreground-2">312 leads sequenced this week</p>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">Inbound engine</span>
                <span className="text-muted-foreground-2">64%</span>
              </div>
              <Progress value={64} indicatorClassName="from-accent to-accent-light" />
              <p className="mt-2 text-xs text-muted-foreground-2">6 posts scheduled this week</p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary-soft p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary-light">
                <Sparkles className="h-3.5 w-3.5" /> AI insight
              </div>
              <p className="text-[0.82rem] leading-relaxed text-foreground/85">
                Posts published before 9am are scoring 22% higher hook rates this week. Consider shifting your
                schedule earlier.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent lead activity</CardTitle>
            <Link to="/app/projects" className="flex items-center gap-1 text-xs font-medium text-primary-light hover:underline">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {recentLeads.map((lead, i) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.03]"
              >
                <Avatar className="h-9 w-9">
                  <AvatarFallback style={{ background: lead.avatarColor }}>{initials(lead.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.86rem] font-medium text-foreground">{lead.name}</p>
                  <p className="truncate text-xs text-muted-foreground-2">
                    {lead.title} · {lead.company}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {lead.stage}
                </Badge>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Inbox activity</CardTitle>
            <Link to="/app/workspace" className="flex items-center gap-1 text-xs font-medium text-primary-light hover:underline">
              Open <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {recentActivity.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.03]"
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback style={{ background: c.avatarColor }}>{initials(c.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.84rem] font-medium text-foreground">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground-2">{c.preview}</p>
                </div>
                {c.unread && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Recently published content</CardTitle>
          <Link to="/app/projects" className="flex items-center gap-1 text-xs font-medium text-primary-light hover:underline">
            View calendar <ArrowRight className="h-3 w-3" />
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {contentPosts
              .filter((p) => p.status === "Published")
              .slice(0, 3)
              .map((post) => (
                <div key={post.id} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant="accent">{post.type}</Badge>
                    <span className="text-xs font-semibold text-accent-light">Hook {post.hookScore}</span>
                  </div>
                  <p className="mb-2 line-clamp-2 text-[0.86rem] font-medium leading-snug text-foreground">{post.title}</p>
                  <p className="text-xs text-muted-foreground-2">{post.views} views · {post.engagement}</p>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
