# Gali Venkata Ravana — Developer Portfolio

A modern, responsive, production-ready developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed for effortless deployment on **Vercel**.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + custom dark glassmorphic design system (`#080808`)
- **Animations:** Framer Motion (with global `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Project Structure

```text
app/
  api/contact/route.ts    # Validated contact form endpoint (supports optional Resend)
  icon.svg                # Site favicon
  layout.tsx              # Root layout, Google Fonts, SEO & Open Graph metadata
  page.tsx                # Main single-page portfolio composition
  robots.ts               # Dynamic robots.txt
  sitemap.ts              # Dynamic sitemap.xml
components/
  ui/MotionPrimitives.tsx # MotionConfig, ScrollProgress, Reveal, SectionHeader
  AboutSection.tsx
  ContactSection.tsx
  ExperienceSection.tsx
  Footer.tsx
  HeroSection.tsx
  Navbar.tsx
  ProjectsSection.tsx
  SkillsSection.tsx
data/
  experience.ts           # Experience & Education timeline
  navigation.ts           # Navbar & Footer navigation links
  profile.ts              # Name, title, bio, stats, social links, resume URL
  projects.ts             # Featured projects & category filters
  skills.ts               # Categorized technical skills
lib/
  utils.ts                # ClassName helper & canonical site URL resolver
public/
  images/                 # Hero visual & project preview graphics
  Gali_Venkata_Ravana_Resume.pdf
styles/
  globals.css             # Tailwind v4 theme & glassmorphic utilities
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

## Customizing Portfolio Content

All portfolio content lives in `data/` so you can update everything without modifying UI components:

- **Personal Info & Socials (`data/profile.ts`):** Update your name, rotating hero taglines, intro, GitHub/LinkedIn/Email links, about narrative, statistics, and soft skills.
- **Technical Skills (`data/skills.ts`):** Add, edit, or reorder skills across `Frontend Development`, `Backend & AI Systems`, `Databases`, `Programming Languages`, and `Tools & Technologies`.
- **Experience & Education (`data/experience.ts`):** Update roles, durations, responsibilities, achievements, and academic details.

### How to Add or Edit Projects

Open `data/projects.ts` and add a new object to `projectsData`:

```ts
{
  id: "my-new-project",
  title: "Project Title",
  category: "AI & Data", // "AI & Data" | "BI & Analytics" | "Full Stack"
  featuredLabel: "Stack Subtitle",
  description: "Short overview of what the project solves.",
  highlights: ["Key outcome 1", "Key outcome 2"],
  technologies: ["Python", "Next.js", "SQL"],
  image: "/images/my-project-preview.png",
  liveUrl: "https://your-live-demo.vercel.app",
  githubUrl: "https://github.com/your-username/your-repo",
}
```

### How to Update Profile Image & Resume

1. **Profile Photo:** Place your portrait image in `public/images/profile.jpg` (or `.png` / `.webp`), then set `profileImage: "/images/profile.jpg"` in `data/profile.ts`. Leave `profileImage: undefined` to display the abstract architecture card.
2. **Resume PDF:** Replace `public/Gali_Venkata_Ravana_Resume.pdf` with your latest PDF, or update `resumeUrl` in `data/profile.ts`.

## Contact Form & Email Setup

The contact form submits to `app/api/contact/route.ts` with both client-side and server-side validation.

- **Preview Mode (Default):** Works out of the box without any API key—validates submissions and returns a confirmation response.
- **Live Email Delivery (Optional via Resend):**
  1. Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings).
  2. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
  3. Keep all secrets in environment variables—never commit `.env.local`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [Vercel](https://vercel.com/new) and import your repository.
3. Framework preset is auto-detected as **Next.js**.
4. (Optional) Add environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`).
5. Click **Deploy**—Vercel automatically builds (`npm run build`) and serves your site over HTTPS.
