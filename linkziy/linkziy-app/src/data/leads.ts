export type LeadStage = "New" | "Enriched" | "Sequenced" | "Replied" | "Meeting" | "Won";

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  avatarColor: string;
  stage: LeadStage;
  icpScore: number;
  source: string;
  lastActivity: string;
  campaign: string;
}

const names = [
  ["Priya Raman", "VP Growth", "Northpeak"],
  ["Daniel Cho", "Head of Sales", "Brevix"],
  ["Maya Okafor", "Founder & CEO", "Stride"],
  ["Tomas Lindgren", "Revenue Lead", "Helio"],
  ["Sofia Marchetti", "Demand Gen Manager", "Lumen Labs"],
  ["Jacob Reyes", "Director of Partnerships", "Atlas Coop"],
  ["Aisha Bello", "VP Marketing", "Vexlon"],
  ["Lucas Bauer", "Founder", "Karra"],
  ["Hannah Kim", "Sales Manager", "Skyrune"],
  ["Owen Walsh", "Growth Lead", "Folio"],
  ["Nina Petrova", "Head of BD", "Brevix"],
  ["Ravi Shankar", "CRO", "Northpeak"],
];

const stages: LeadStage[] = ["New", "Enriched", "Sequenced", "Replied", "Meeting", "Won"];
const sources = ["Sales Nav search", "Post engager", "Group member", "Event attendee", "Custom URL list"];
const campaigns = ["Series B founders", "RevOps leaders", "Agency outreach Q3", "Warm post engagers"];
const colors = ["#7c5cff", "#36e2b4", "#ffb454", "#ff5d6c", "#5b8def", "#e879f9"];

export const leads: Lead[] = names.map(([name, title, company], i) => ({
  id: `lead-${i + 1}`,
  name,
  title,
  company,
  avatarColor: colors[i % colors.length],
  stage: stages[i % stages.length],
  icpScore: 62 + ((i * 7) % 38),
  source: sources[i % sources.length],
  lastActivity: ["2h ago", "Yesterday", "3 days ago", "1 week ago"][i % 4],
  campaign: campaigns[i % campaigns.length],
}));

export const pipelineSummary = stages.map((stage) => ({
  stage,
  count: leads.filter((l) => l.stage === stage).length,
}));

export interface Sequence {
  id: string;
  name: string;
  status: "Active" | "Paused" | "Draft" | "Completed";
  leads: number;
  replyRate: number;
  meetingRate: number;
  steps: number;
  updated: string;
}

export const sequences: Sequence[] = [
  { id: "seq-1", name: "Series B founders — cold open", status: "Active", leads: 312, replyRate: 18, meetingRate: 6, steps: 4, updated: "2h ago" },
  { id: "seq-2", name: "RevOps leaders — case study angle", status: "Active", leads: 184, replyRate: 24, meetingRate: 9, steps: 5, updated: "5h ago" },
  { id: "seq-3", name: "Agency outreach — white-label pitch", status: "Paused", leads: 96, replyRate: 14, meetingRate: 4, steps: 3, updated: "1 day ago" },
  { id: "seq-4", name: "Warm post engagers — quick follow-up", status: "Active", leads: 211, replyRate: 31, meetingRate: 12, steps: 3, updated: "1 day ago" },
  { id: "seq-5", name: "Event attendees — SaaStr 2026", status: "Draft", leads: 0, replyRate: 0, meetingRate: 0, steps: 4, updated: "3 days ago" },
  { id: "seq-6", name: "Q1 re-engagement — cold list", status: "Completed", leads: 420, replyRate: 11, meetingRate: 3, steps: 6, updated: "2 weeks ago" },
];
