import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { TrendingUp, MessageSquare, Calendar as CalendarIcon, Eye } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { pipelineTrend, engineSplit, weeklyActivity, contentPerformance, topPosts } from "@/data/analytics";
import { chartTooltipStyle, chartColors } from "@/lib/chart-config";
import { formatNumber } from "@/lib/utils";

export function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-foreground">Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">Attribution across both engines, all accounts.</p>
        </div>
        <Select defaultValue="6m">
          <SelectTrigger className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="6m">Last 6 months</SelectItem>
            <SelectItem value="1y">Last 12 months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total replies" value="1,480" change={28} icon={<MessageSquare className="h-5 w-5" />} accent="primary" index={0} />
        <StatCard label="Meetings booked" value="106" change={19} icon={<CalendarIcon className="h-5 w-5" />} accent="accent" index={1} />
        <StatCard label="Content views" value="72.4k" change={54} icon={<Eye className="h-5 w-5" />} accent="warning" index={2} />
        <StatCard label="Pipeline attributed" value="$3.9M" change={31} icon={<TrendingUp className="h-5 w-5" />} accent="destructive" index={3} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pipeline & meetings trend</CardTitle>
          <CardDescription>Monthly replies, meetings and pipeline value</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pipelineTrend} margin={{ left: -10, top: 4 }}>
                <CartesianGrid stroke={chartColors.grid} vertical={false} />
                <XAxis dataKey="date" stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip {...chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, color: chartColors.axis }} />
                <Line type="monotone" dataKey="replies" name="Replies" stroke={chartColors.primary} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="meetings" name="Meetings" stroke={chartColors.accent} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly activity by engine</CardTitle>
            <CardDescription>Outbound actions vs. inbound posts, last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivity} margin={{ left: -20, top: 4 }}>
                  <CartesianGrid stroke={chartColors.grid} vertical={false} />
                  <XAxis dataKey="day" stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip {...chartTooltipStyle} />
                  <Bar dataKey="outbound" name="Outbound" fill={chartColors.primary} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="inbound" name="Inbound" fill={chartColors.accent} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engine split</CardTitle>
            <CardDescription>Share of total pipeline actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={engineSplit} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                    {engineSplit.map((e) => (
                      <Cell key={e.name} fill={e.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip {...chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6">
              {engineSplit.map((e) => (
                <div key={e.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
                  {e.name} · {e.value}%
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Content performance</CardTitle>
            <CardDescription>Views across all published posts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={contentPerformance} margin={{ left: -10, top: 4 }}>
                  <defs>
                    <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartColors.accent} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={chartColors.accent} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={chartColors.grid} vertical={false} />
                  <XAxis dataKey="date" stroke={chartColors.axis} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke={chartColors.axis}
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => formatNumber(v)}
                  />
                  <Tooltip {...chartTooltipStyle} formatter={(v: number) => formatNumber(v)} />
                  <Area type="monotone" dataKey="views" stroke={chartColors.accent} fill="url(#viewsFill)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top performing posts</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {topPosts.map((p, i) => (
              <div key={p.title} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.06] text-xs font-semibold text-muted-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[0.82rem] font-medium leading-snug text-foreground">{p.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground-2">
                    {p.views} views · Hook {p.hookScore}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
