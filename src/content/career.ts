export const jobs = [
  {
    company: "Wonder Craftz",
    role: "Associate Software Developer",
    period: "Oct 2025 to present",
    points: [
      "Develop and maintain production features in React Native and TypeScript, built on reusable components.",
      "Design and refine complete screens in Figma, using Claude, and take them straight into development.",
      "Work across the backend: PostgreSQL, Firebase, cloud functions, GraphQL, REST APIs and FastAPI integrations.",
      "Work on CI/CD pipelines and deployment.",
      "Contribute to event-driven notifications using Firebase Cloud Messaging, activity analytics, event queues and server-side processing.",
      "Integrate the Anthropic Claude API into notification writing and campaign scheduling, with context-aware prompts and content restrictions that keep drafts within business requirements.",
    ],
    stack: "React Native, TypeScript, GraphQL, PostgreSQL, Firebase, FastAPI, Claude API, Figma",
  },
  {
    company: "Wonder Craftz",
    role: "Junior Software Engineer",
    period: "Sep to Oct 2025",
    points: [
      "Completely redesigned the Health Explorer AI interface with a mobile-responsive approach.",
      "Optimized its codebase around reusable components, for a more scalable frontend.",
    ],
    stack: "React, Next.js, Ant Design",
  },
  {
    company: "Wonder Craftz",
    role: "Software Development Intern",
    period: "Jul to Sep 2025",
    points: [
      "Developed reusable frontend components and application features.",
      "Moved from React to Next.js and the App Router.",
      "Worked with the team on debugging, code improvements, tickets and Git-based workflows.",
    ],
    stack: "React, Next.js, JavaScript, Git",
  },
  {
    company: "The Dev Corporate",
    role: "Software Development Intern",
    period: "Aug to Sep 2024",
    points: ["Developed frontend components and contributed to application state management."],
    stack: "React, Redux",
  },
];

/** Months are "YYYY-MM"; both ends are inclusive. No `to` means it is ongoing. */
export type Span = { label: string; detail: string; from: string; to?: string; kind: "study" | "certificate" | "work" };

export const journey: Span[] = [
  { label: "BSc Computer Science, The University of Lahore", detail: "Sep 2022 to Jun 2026, CGPA 3.56 of 4.00", from: "2022-09", to: "2026-06", kind: "study" },
  { label: "Fundamentals of Java Programming, Board Infinity", detail: "Certificate, Jun 2024", from: "2024-06", to: "2024-06", kind: "certificate" },
  { label: "React Basics, Meta", detail: "Certificate, Jul 2024", from: "2024-07", to: "2024-07", kind: "certificate" },
  { label: "Advanced React, Meta", detail: "Certificate, Aug 2024", from: "2024-08", to: "2024-08", kind: "certificate" },
  { label: "Introduction to DevOps, IBM", detail: "Certificate, Aug 2024", from: "2024-08", to: "2024-08", kind: "certificate" },
  { label: "Intern, The Dev Corporate", detail: "Aug to Sep 2024", from: "2024-08", to: "2024-09", kind: "work" },
  { label: "Intern, Wonder Craftz", detail: "Jul to Sep 2025", from: "2025-07", to: "2025-09", kind: "work" },
  { label: "Junior Software Engineer, Wonder Craftz", detail: "Sep to Oct 2025", from: "2025-09", to: "2025-10", kind: "work" },
  { label: "Associate Software Developer, Wonder Craftz", detail: "Oct 2025 to present", from: "2025-10", kind: "work" },
];
