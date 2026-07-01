export interface Message {
  id: string;
  from: "them" | "me" | "ai";
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  title: string;
  company: string;
  avatarColor: string;
  preview: string;
  time: string;
  unread: boolean;
  channel: "Outbound reply" | "Content comment" | "Connection request";
  messages: Message[];
}

export const conversations: Conversation[] = [
  {
    id: "c1",
    name: "Priya Raman",
    title: "VP Growth",
    company: "Northpeak",
    avatarColor: "#7c5cff",
    preview: "Happy to send a calendar link — does Thursday 2pm work?",
    time: "2m",
    unread: true,
    channel: "Outbound reply",
    messages: [
      { id: "m1", from: "me", text: "Hey Priya — saw your post on scaling growth without scaling headcount. Worth a quick 15?", time: "Mon 9:02am" },
      { id: "m2", from: "them", text: "Sure, what's this regarding exactly?", time: "Mon 11:40am" },
      { id: "m3", from: "ai", text: "Happy to send a calendar link — does Thursday 2pm work for a quick 15?", time: "Just now" },
    ],
  },
  {
    id: "c2",
    name: "Daniel Cho",
    title: "Head of Sales",
    company: "Brevix",
    avatarColor: "#36e2b4",
    preview: "Loved the carousel on hook scoring, do you have the data behind it?",
    time: "18m",
    unread: true,
    channel: "Content comment",
    messages: [
      { id: "m1", from: "them", text: "Loved the carousel on hook scoring, do you have the data behind it?", time: "Today 8:55am" },
    ],
  },
  {
    id: "c3",
    name: "Maya Okafor",
    title: "Founder & CEO",
    company: "Stride",
    avatarColor: "#ffb454",
    preview: "Thanks for connecting! Excited to follow your content.",
    time: "1h",
    unread: false,
    channel: "Connection request",
    messages: [
      { id: "m1", from: "them", text: "Thanks for connecting! Excited to follow your content.", time: "Today 8:10am" },
      { id: "m2", from: "me", text: "Thanks Maya — likewise, congrats on the Series A news.", time: "Today 8:42am" },
    ],
  },
  {
    id: "c4",
    name: "Tomas Lindgren",
    title: "Revenue Lead",
    company: "Helio",
    avatarColor: "#ff5d6c",
    preview: "Can you walk me through pricing for the Scale plan?",
    time: "3h",
    unread: false,
    channel: "Outbound reply",
    messages: [
      { id: "m1", from: "them", text: "Can you walk me through pricing for the Scale plan?", time: "Today 6:14am" },
    ],
  },
  {
    id: "c5",
    name: "Sofia Marchetti",
    title: "Demand Gen Manager",
    company: "Lumen Labs",
    avatarColor: "#5b8def",
    preview: "This is exactly the workflow we've been missing, thank you.",
    time: "Yesterday",
    unread: false,
    channel: "Content comment",
    messages: [
      { id: "m1", from: "them", text: "This is exactly the workflow we've been missing, thank you.", time: "Yesterday 4:20pm" },
    ],
  },
  {
    id: "c6",
    name: "Jacob Reyes",
    title: "Director of Partnerships",
    company: "Atlas Coop",
    avatarColor: "#e879f9",
    preview: "Let's circle back after their Q3 budgeting cycle.",
    time: "2 days",
    unread: false,
    channel: "Outbound reply",
    messages: [
      { id: "m1", from: "them", text: "Let's circle back after their Q3 budgeting cycle.", time: "Mon 2:11pm" },
    ],
  },
];
