export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Member" | "Viewer";
  status: "Active" | "Invited";
  avatarColor: string;
  accounts: number;
  joined: string;
}

export const teamMembers: TeamMember[] = [
  { id: "t1", name: "You", email: "you@linkziy.com", role: "Owner", status: "Active", avatarColor: "#7c5cff", accounts: 3, joined: "Jan 2026" },
  { id: "t2", name: "Elena Vance", email: "elena@linkziy.com", role: "Admin", status: "Active", avatarColor: "#36e2b4", accounts: 2, joined: "Feb 2026" },
  { id: "t3", name: "Marcus Webb", email: "marcus@linkziy.com", role: "Member", status: "Active", avatarColor: "#ffb454", accounts: 1, joined: "Mar 2026" },
  { id: "t4", name: "Ines Almeida", email: "ines@linkziy.com", role: "Member", status: "Active", avatarColor: "#5b8def", accounts: 1, joined: "Apr 2026" },
  { id: "t5", name: "Theo Park", email: "theo@linkziy.com", role: "Viewer", status: "Invited", avatarColor: "#e879f9", accounts: 0, joined: "Pending" },
];

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "reply" | "meeting" | "content" | "billing" | "system";
}

export const notifications: NotificationItem[] = [
  { id: "n1", title: "New reply from Priya Raman", description: "Replied to your outbound sequence \"Series B founders\"", time: "2m ago", read: false, type: "reply" },
  { id: "n2", title: "Meeting booked", description: "Daniel Cho booked a 15-min call for Thursday 2:00pm", time: "1h ago", read: false, type: "meeting" },
  { id: "n3", title: "Post published", description: "\"Why your outbound and content teams should share one dataset\" went live", time: "3h ago", read: false, type: "content" },
  { id: "n4", title: "AI credits at 80%", description: "You've used 800 of 1,000 AI credits this billing cycle", time: "6h ago", read: true, type: "billing" },
  { id: "n5", title: "Sequence paused automatically", description: "\"Agency outreach\" was paused after 3 bounced connection requests", time: "Yesterday", read: true, type: "system" },
  { id: "n6", title: "Weekly report ready", description: "Your Jun 16–22 performance report is ready to view", time: "2 days ago", read: true, type: "system" },
  { id: "n7", title: "New team member joined", description: "Ines Almeida accepted their invite", time: "3 days ago", read: true, type: "system" },
];

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  connected: boolean;
  color: string;
}

export const integrations: Integration[] = [
  { id: "i1", name: "LinkedIn Sales Navigator", description: "Pull advanced search results directly into your lead lists.", category: "Sourcing", connected: true, color: "#0a66c2" },
  { id: "i2", name: "HubSpot", description: "Sync contacts, deals, and pipeline stages two ways.", category: "CRM", connected: true, color: "#ff7a59" },
  { id: "i3", name: "Salesforce", description: "Push enriched leads and meeting outcomes to Salesforce.", category: "CRM", connected: false, color: "#00a1e0" },
  { id: "i4", name: "Slack", description: "Get reply and meeting alerts in your team channel.", category: "Notifications", connected: true, color: "#611f69" },
  { id: "i5", name: "Google Calendar", description: "Auto-book meetings into your team's shared calendar.", category: "Scheduling", connected: true, color: "#4285f4" },
  { id: "i6", name: "Calendly", description: "Drop your booking link straight into AI-drafted replies.", category: "Scheduling", connected: false, color: "#006bff" },
  { id: "i7", name: "Zapier", description: "Connect Linkziy to 6,000+ apps with custom triggers.", category: "Automation", connected: false, color: "#ff4a00" },
  { id: "i8", name: "Gmail", description: "Send AI-drafted follow-ups by email when LinkedIn stalls.", category: "Email", connected: false, color: "#ea4335" },
];

export interface Invoice {
  id: string;
  number: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
}

export const invoices: Invoice[] = [
  { id: "inv-1", number: "INV-2026-0612", date: "Jun 1, 2026", amount: "$79.00", status: "Paid" },
  { id: "inv-2", number: "INV-2026-0512", date: "May 1, 2026", amount: "$79.00", status: "Paid" },
  { id: "inv-3", number: "INV-2026-0412", date: "Apr 1, 2026", amount: "$79.00", status: "Paid" },
  { id: "inv-4", number: "INV-2026-0312", date: "Mar 1, 2026", amount: "$39.00", status: "Paid" },
  { id: "inv-5", number: "INV-2026-0212", date: "Feb 1, 2026", amount: "$39.00", status: "Paid" },
];
