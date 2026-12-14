export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone?: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  brandMark: string;
  title: string;
  availabilityText: string;
  rotatingTaglines: string[];
  heroIntro: string;
  resumeUrl: string;
  profileImage?: string;
  location: string;
  social: SocialLinks;
  about: {
    headline: string;
    intro: string;
    journey: string;
    specialization: string;
    approach: string;
    stats: StatItem[];
    softSkills: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    responseTime: string;
  };
}

/**
 * Centralized personal profile configuration.
 * Update any field here to customize the portfolio without modifying component logic.
 */
export const profileData: ProfileData = {
  name: "Gali Venkata Ravana",
  shortName: "Venkata Ravana",
  brandMark: "GVR",
  title: "Full Stack Developer",
  availabilityText: "Available for Opportunities",
  rotatingTaglines: [
    "AI-Powered Analytics & Web Applications",
    "Generative AI & Agentic AI Solutions",
    "Data Pipelines, SQL & Interactive BI",
    "Clean, Scalable Full Stack Experiences",
  ],
  heroIntro:
    "Dynamic Computer Science & Engineering scholar and Data Analytics with AI practitioner crafting data-driven applications, intelligent automation, and modern web interfaces that turn complex data into measurable business impact.",
  resumeUrl: "/Gali_Venkata_Ravana_Resume.pdf",
  // Set profileImage to "/images/profile.jpg" if you add a personal portrait in public/images/
  profileImage: undefined,
  location: "India",
  social: {
    // Replace with your live GitHub profile URL
    github: "https://github.com/venkataravana-gali",
    linkedin: "https://www.linkedin.com/in/gali-venkata-ravana-9136523a4",
    email: "venkataravanagali6@gmail.com",
    phone: "+91 7569576556",
  },
  about: {
    headline: "Bridging Data Intelligence, Modern AI, and Web Engineering.",
    intro:
      "I am a Computer Science & Engineering undergraduate at Vignan's Nirula Institute of Technology and Science for Women (CGPA 9.29/10) with practical expertise spanning Data Analytics, Data Science, Generative AI, Agentic AI, and modern web technologies.",
    journey:
      "Beginning my B.Tech in Computer Science and Engineering in 2025 alongside hands-on corporate training in Data Analytics with AI at Mydream Corporate Training, I have focused on mastering the complete lifecycle from raw data cleaning and SQL querying to interactive dashboards and web interfaces.",
    specialization:
      "I specialize in Python, SQL, Pandas, NumPy, Power BI (DAX), Tableau, and web foundations (HTML, CSS, JavaScript, Git/GitHub)—combining analytical rigor with emerging Generative and Agentic AI workflows.",
    approach:
      "Every project starts with understanding the real-world decision or user pain point behind the requirements. I clean and structure the underlying data, validate insights statistically, and deliver clean, intuitive interfaces or dashboards that empower confident action.",
    stats: [
      {
        label: "Academic CGPA",
        value: "9.29 / 10",
        detail: "B.Tech in Computer Science & Engineering",
      },
      {
        label: "Core Domains",
        value: "5+",
        detail: "Data Analytics, DS, GenAI, Agentic AI & Web",
      },
      {
        label: "Technical Stack",
        value: "15+",
        detail: "Python, SQL, Power BI, Tableau & Web Tools",
      },
      {
        label: "Current Focus",
        value: "AI + Web",
        detail: "Internship & Industry-Oriented Training",
      },
    ],
    softSkills: [
      "Communication & Collaboration",
      "Adaptability & Flexibility",
      "Time Management & Organization",
      "Leadership & Teamwork",
      "Ethical and Responsible",
    ],
  },
  contact: {
    heading: "Let's Build Something Together",
    subheading:
      "Whether you are looking for a motivated intern, collaborating on an AI or analytics solution, or building a modern web application, I would love to connect.",
    responseTime: "Typically replies within 24 hours",
  },
};
