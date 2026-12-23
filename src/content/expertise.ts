import {
  siAlgolia, siAntdesign, siFigma, siMongodb, siMui, siStripe, siSupabase, siVite, siClaude, siCss, siExpress, siFastapi, siFirebase, siGit, siGithub, siGraphql, siHtml5,
  siJavascript, siJest, siNextdotjs, siNodedotjs, siPostgresql, siReact, siRedis, siRedux, siSass, siSqlite,
  siTailwindcss, siTestinglibrary, siTypescript,
} from "simple-icons";

type Tech = { name: string; path?: string };
const t = (name: string, icon?: { path: string }): Tech => ({ name, path: icon?.path });

export const expertise: { area: string; note: string; tech: Tech[] }[] = [
  {
    area: "Mobile",
    note: "Production features for Tameer.ai",
    tech: [t("React Native", siReact), t("TypeScript", siTypescript), t("JavaScript", siJavascript), t("Push notifications", siFirebase)],
  },
  {
    area: "Backend and APIs",
    note: "Services and integrations behind the apps",
    tech: [t("Node.js", siNodedotjs), t("Express.js", siExpress), t("REST APIs"), t("GraphQL", siGraphql), t("FastAPI", siFastapi), t("Cloud Functions", siFirebase), t("Stripe", siStripe)],
  },
  {
    area: "Web",
    note: "Health Explorer AI, Deep Finance and N24 Arts",
    tech: [t("React", siReact), t("Next.js", siNextdotjs), t("Tailwind CSS", siTailwindcss), t("Ant Design", siAntdesign), t("Material UI", siMui), t("Vite", siVite), t("SCSS", siSass), t("HTML5", siHtml5), t("CSS3", siCss)],
  },
  {
    area: "Databases and cloud",
    note: "Relational, document and cache",
    tech: [t("PostgreSQL", siPostgresql), t("Firebase", siFirebase), t("Firestore", siFirebase), t("SQLite", siSqlite), t("Redis", siRedis), t("MongoDB", siMongodb), t("Supabase", siSupabase)],
  },
  {
    area: "State",
    note: "Shared state in React apps",
    tech: [t("Redux Toolkit", siRedux), t("React Hooks", siReact)],
  },
  {
    area: "AI integration",
    note: "Notification drafts on Tameer.ai",
    tech: [t("Anthropic Claude API", siClaude), t("LLM prompting"), t("Context-aware generation")],
  },
  {
    area: "Tools and testing",
    note: "Design, version control, tests, delivery and search",
    tech: [t("Git", siGit), t("GitHub", siGithub), t("Jest", siJest), t("React Testing Library", siTestinglibrary), t("CI/CD"), t("Algolia", siAlgolia), t("Figma", siFigma)],
  },
];
