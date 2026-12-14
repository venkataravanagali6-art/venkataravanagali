export interface ExperienceItem {
  id: string;
  type: "experience" | "education";
  title: string;
  organization: string;
  duration: string;
  badge: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

/**
 * Centralized Experience & Education timeline data.
 * Populated directly from Gali Venkata Ravana's resume.
 */
export const timelineData: ExperienceItem[] = [
  {
    id: "mydream-corporate-training",
    type: "experience",
    title: "Data Analytics with AI (Intern)",
    organization: "Mydream Corporate Training",
    duration: "Dec 2025 – Present",
    badge: "Current Internship",
    summary:
      "Applying Python, SQL, Power BI, and Excel across end-to-end data cleaning, exploratory analysis, and executive dashboarding workflows.",
    responsibilities: [
      "Performed data cleaning, preprocessing, and transformation using Python, Pandas, and NumPy—handling missing values, duplicate records, outliers, and inconsistent formats.",
      "Conducted Exploratory Data Analysis (EDA) and created Matplotlib visualizations including bar charts, line graphs, histograms, scatter plots, and pie charts.",
      "Wrote SQL queries utilizing SELECT, WHERE, GROUP BY, ORDER BY, JOIN, subqueries, and aggregate functions to extract and analyze relational data.",
      "Designed interactive Power BI dashboards with charts, cards, slicers, filters, drill-down features, and custom DAX calculated columns and measures.",
      "Used Microsoft Excel (VLOOKUP, XLOOKUP, IF, SUMIF, COUNTIF, INDEX-MATCH, Pivot Tables, and Pivot Charts) for data cleaning and business reporting.",
    ],
    achievements: [
      "Selected for the Data Analytics with AI internship at Mydream Corporate Training.",
      "Delivered structured analytical reports and interactive dashboards supporting data-driven decision-making.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "SQL",
      "Power BI",
      "DAX",
      "MS Excel",
    ],
  },
  {
    id: "vignans-nirula-btech",
    type: "education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Vignan's Nirula Institute of Technology and Science for Women",
    duration: "2025 – Present",
    badge: "CGPA: 9.29 / 10",
    summary:
      "Pursuing undergraduate engineering studies in Computer Science & Engineering while actively building practical skills in Data Science, Generative AI, Agentic AI, and modern web development.",
    responsibilities: [
      "Core coursework in Computer Science fundamentals, programming, relational databases, and software engineering.",
      "Hands-on exploration across Data Analytics, Data Science, Machine Learning, Generative AI, and Agentic AI.",
      "Collaborating on real-world technical projects and industry-aligned problem solving.",
    ],
    achievements: [
      "Maintaining an outstanding academic record with a 9.29 / 10 CGPA.",
      "Developing cross-disciplinary fluency in both AI/Data Analytics and Web Technologies.",
    ],
    technologies: [
      "Computer Science",
      "Python",
      "SQL Server",
      "HTML & CSS",
      "JavaScript",
      "Git & GitHub",
    ],
  },
];
