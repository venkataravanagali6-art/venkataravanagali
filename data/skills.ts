export type SkillIconName =
  | "layout"
  | "server"
  | "database"
  | "code"
  | "wrench";

export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIconName;
  accent: "blue" | "violet" | "cyan";
  skills: SkillItem[];
}

/**
 * Centralized skills data.
 * Organized into the 5 core engineering & analytics categories.
 * Easily add, reorder, or edit items here without touching UI components.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Responsive interfaces, modern web standards, and interactive UI",
    icon: "layout",
    accent: "blue",
    skills: [
      { name: "HTML5", level: "Semantic Markup" },
      { name: "CSS3", level: "Responsive Design" },
      { name: "JavaScript", level: "ES6+ & DOM" },
      { name: "React & Next.js", level: "App Router" },
      { name: "Tailwind CSS", level: "Design Systems" },
      { name: "Framer Motion", level: "UI Motion" },
    ],
  },
  {
    id: "backend",
    title: "Backend & AI Systems",
    subtitle: "Data processing, analytical pipelines, and intelligent workflows",
    icon: "server",
    accent: "violet",
    skills: [
      { name: "Python", level: "Core & Scripting" },
      { name: "Generative AI", level: "LLM Workflows" },
      { name: "Agentic AI", level: "Autonomous Systems" },
      { name: "Machine Learning", level: "Predictive Modeling" },
      { name: "Data Science", level: "EDA & Statistics" },
      { name: "REST APIs", level: "Next.js Route Handlers" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Structured querying, relational modeling, and data extraction",
    icon: "database",
    accent: "cyan",
    skills: [
      { name: "SQL Server", level: "RDBMS" },
      { name: "SQL Queries", level: "SELECT, JOIN & Subqueries" },
      { name: "Aggregations", level: "GROUP BY & Filtering" },
      { name: "Data Cleaning", level: "Outliers & Deduplication" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Languages used across analytics, AI, and web development",
    icon: "code",
    accent: "blue",
    skills: [
      { name: "Python", level: "Primary Language" },
      { name: "SQL", level: "Data & Analytics" },
      { name: "JavaScript", level: "Web Engineering" },
      { name: "TypeScript", level: "Type-Safe Apps" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    subtitle: "BI platforms, scientific libraries, and developer environments",
    icon: "wrench",
    accent: "violet",
    skills: [
      { name: "Pandas & NumPy", level: "Data Manipulation" },
      { name: "Matplotlib & Seaborn", level: "Data Visualization" },
      { name: "Power BI & DAX", level: "Interactive Dashboards" },
      { name: "Tableau", level: "Visual Analytics" },
      { name: "Microsoft Excel", level: "XLOOKUP, Pivot & Macros" },
      { name: "Git & GitHub", level: "Version Control" },
      { name: "VS Code & Visual Studio", level: "IDEs" },
      { name: "PowerPoint & Word", level: "Reporting & Decks" },
    ],
  },
];
