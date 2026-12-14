export type ProjectCategory = "All" | "AI & Data" | "BI & Analytics" | "Full Stack";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  featuredLabel: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  /** Flag to indicate sample/editable placeholder project data */
  isSample?: boolean;
}

/**
 * Centralized Featured Projects data.
 * Sample projects below are structured as editable portfolio placeholders
 * aligned with Data Analytics, AI, Power BI, SQL, and Full Stack Web skills.
 * Replace titles, descriptions, links, and preview images in public/images/ as needed.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "agentic-insight-copilot",
    title: "Agentic Data Insight Copilot",
    category: "AI & Data",
    featuredLabel: "Generative & Agentic AI",
    description:
      "An interactive analytics workspace that ingests raw CSV datasets, runs automated Python/Pandas EDA pipelines to detect missing values and outliers, and surfaces natural-language executive summaries.",
    highlights: [
      "Automated missing-value, duplicate, and outlier diagnostics",
      "Dynamic exploratory charts and statistical summary cards",
      "Modular prompt workflow for business-ready insight synthesis",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Generative AI", "Next.js", "TypeScript"],
    image: "/images/project-ai-copilot.svg",
    liveUrl: "https://example.com/agentic-insight-copilot",
    githubUrl: "https://github.com/venkataravana-gali/agentic-insight-copilot",
    isSample: true,
  },
  {
    id: "executive-sales-powerbi",
    title: "Enterprise Revenue & KPI Intelligence",
    category: "BI & Analytics",
    featuredLabel: "Power BI & SQL Server",
    description:
      "End-to-end business intelligence solution combining SQL Server extraction queries with an interactive Power BI dashboard featuring custom DAX measures, drill-down views, and regional slicers.",
    highlights: [
      "SQL joins, subqueries, and aggregate pipelines for clean staging",
      "Custom DAX calculated columns and YoY performance measures",
      "Interactive slicers, KPI cards, and drill-through reporting",
    ],
    technologies: ["Power BI", "DAX", "SQL Server", "Excel", "Matplotlib"],
    image: "/images/project-powerbi-suite.svg",
    liveUrl: "https://example.com/enterprise-kpi-intelligence",
    githubUrl: "https://github.com/venkataravana-gali/enterprise-kpi-intelligence",
    isSample: true,
  },
  {
    id: "eda-telemetry-studio",
    title: "Visual EDA & Anomaly Explorer",
    category: "AI & Data",
    featuredLabel: "Data Science & Visualization",
    description:
      "A Python-powered exploratory data analysis suite generating correlation heatmaps, distribution histograms, scatter matrices, and segmented trend narratives for multi-dimensional datasets.",
    highlights: [
      "Vectorized NumPy numerical analysis and correlation scoring",
      "Publication-grade Matplotlib and Seaborn visual templates",
      "Clean HTML/CSS web report export for stakeholder review",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "HTML5", "CSS3"],
    image: "/images/project-eda-studio.svg",
    liveUrl: "https://example.com/visual-eda-explorer",
    githubUrl: "https://github.com/venkataravana-gali/visual-eda-explorer",
    isSample: true,
  },
  {
    id: "modern-analytics-portal",
    title: "Modern Portfolio & Learning Hub",
    category: "Full Stack",
    featuredLabel: "Next.js & TypeScript",
    description:
      "A responsive, accessible web platform engineered with Next.js App Router, Tailwind CSS, and Framer Motion to showcase technical case studies, interactive metrics, and validated contact workflows.",
    highlights: [
      "Zero-runtime CSS architecture with glassmorphic dark UI",
      "Accessible keyboard navigation and reduced-motion support",
      "Serverless Next.js API route with input validation",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "JavaScript"],
    image: "/images/project-fullstack-portal.svg",
    liveUrl: "https://example.com/modern-analytics-portal",
    githubUrl: "https://github.com/venkataravana-gali/modern-analytics-portal",
    isSample: true,
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI & Data",
  "BI & Analytics",
  "Full Stack",
];
