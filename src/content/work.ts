export type Screen = { id: string; height: number; alt: string; caption: string };

export const tameerScreens: Screen[] = [
  {
    id: "request",
    height: 1778,
    alt: "First of six steps for posting a project request, asking for the project category",
    caption: "Posting a project request, step one of six",
  },
  {
    id: "assistant",
    height: 1745,
    alt: "Tameer Chat assistant with suggested questions about construction costs",
    caption: "The in-app assistant",
  },
  {
    id: "project",
    height: 1758,
    alt: "A finished house project in Lahore with its trades, description and contact buttons",
    caption: "A project page",
  },
];

export const tameerContributions = [
  {
    title: "Interface across the app",
    body: "I had a major role in developing and maintaining the React Native app. I redesigned its UI in Figma, brought the designs into code, and built it on reusable components.",
  },
  {
    title: "Performance",
    body: "I optimized API requests and implemented caching, which made the app more responsive.",
  },
  {
    title: "Sections run by admins",
    body: "Banners, adverts and app sections are dynamic. Admins set their size, styling and images, and choose which screens they appear on.",
  },
  {
    title: "Backend and delivery",
    body: "I integrated the app with its backend, PostgreSQL and Firebase, and worked on cloud functions, GraphQL, CI/CD pipelines and deployment.",
  },
];

/** Both notification paths, as described in the CV. */
export const notificationFlows = [
  {
    title: "Triggered by activity",
    summary: "Contextual notifications that follow each person’s journey through the app.",
    steps: ["User activity is collected", "Events are queued and aggregated", "A configurable threshold is met", "Firebase Cloud Messaging sends the push"],
  },
  {
    title: "Written with Claude",
    summary: "A composer that turns a plain-language prompt into a campaign.",
    steps: ["Someone describes the message", "Context and content restrictions are applied", "Claude returns a draft", "The campaign is scheduled"],
  },
];

export const tameerStack = ["React Native", "TypeScript", "GraphQL", "PostgreSQL", "Firebase", "Anthropic Claude API"];

/** Average response time before and after the database migration, in milliseconds. */
export const migration = [
  { label: "Firebase", ms: 2000, text: "2,000 ms" },
  { label: "PostgreSQL", ms: 300, text: "About 300 ms" },
];
