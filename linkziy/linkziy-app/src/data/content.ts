export interface ContentPost {
  id: string;
  title: string;
  excerpt: string;
  status: "Draft" | "Scheduled" | "Published";
  type: "Text post" | "Carousel" | "Poll" | "Article";
  hookScore: number;
  predictedViews?: string;
  views?: string;
  engagement?: string;
  scheduledFor: string;
  account: string;
}

export const contentPosts: ContentPost[] = [
  {
    id: "post-1",
    title: "Why your outbound and content teams should share one dataset",
    excerpt: "Most teams run outbound and content as separate motions. Here's what changes when they share signal...",
    status: "Published",
    type: "Text post",
    hookScore: 92,
    views: "14.8k",
    engagement: "412 reactions · 38 comments",
    scheduledFor: "Mon, Jun 22 · 8:10am",
    account: "Founder account",
  },
  {
    id: "post-2",
    title: "5 hooks that outperformed everything else we tested",
    excerpt: "We scored 500+ opening lines against historical reach. These five consistently won...",
    status: "Scheduled",
    type: "Carousel",
    hookScore: 88,
    predictedViews: "11.2k",
    scheduledFor: "Wed, Jul 1 · 9:00am",
    account: "Founder account",
  },
  {
    id: "post-3",
    title: "The unified inbox problem nobody talks about",
    excerpt: "Replies scattered across six tools cost us 4 hours a week. Here's the workflow that fixed it...",
    status: "Scheduled",
    type: "Text post",
    hookScore: 81,
    predictedViews: "8.4k",
    scheduledFor: "Thu, Jul 2 · 7:45am",
    account: "Company page",
  },
  {
    id: "post-4",
    title: "Quick poll: what slows your LinkedIn pipeline down most?",
    excerpt: "Curious what's actually broken for revenue teams running LinkedIn at scale.",
    status: "Draft",
    type: "Poll",
    hookScore: 64,
    scheduledFor: "Not scheduled",
    account: "Founder account",
  },
  {
    id: "post-5",
    title: "How we structure a 4-step sequence that reads human",
    excerpt: "Breaking down the exact sequence structure behind our highest reply rate this quarter...",
    status: "Draft",
    type: "Article",
    hookScore: 73,
    scheduledFor: "Not scheduled",
    account: "Company page",
  },
  {
    id: "post-6",
    title: "Pipeline math: what 412 replies actually turned into",
    excerpt: "We pulled real attribution data from one quarter of outbound + content running together...",
    status: "Published",
    type: "Carousel",
    hookScore: 95,
    views: "21.3k",
    engagement: "640 reactions · 71 comments",
    scheduledFor: "Fri, Jun 19 · 8:30am",
    account: "Founder account",
  },
];

// 5-week calendar grid, values: 0 none, 1 outbound-tagged, 2 inbound-tagged, 3 both
export const calendarWeeks: number[][] = [
  [0, 1, 0, 2, 1, 0, 0],
  [1, 0, 2, 1, 2, 0, 0],
  [0, 2, 1, 0, 2, 1, 0],
  [2, 1, 0, 1, 0, 2, 0],
  [1, 0, 2, 0, 1, 2, 0],
];
