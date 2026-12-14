"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
} from "@/data/projects";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Selected case studies & interactive builds."
            description="Sample showcase projects tailored around AI, Data Analytics, Business Intelligence, and Full Stack Web Engineering. Easily swap in your own repositories and live URLs in data/projects.ts."
          />

          {/* Category Filter Tabs */}
          <Reveal className="mb-10 md:mb-16">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5"
            >
              {projectCategories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm",
                      isSelected ? "text-white" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/80 to-violet-600/80"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Project Preview */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0B0B10]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-70"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#080808]/80 px-3 py-1 font-mono text-[11px] font-medium text-blue-300 backdrop-blur-md">
                      {project.featuredLabel}
                    </span>
                    {project.isSample ? (
                      <span className="rounded-full border border-violet-400/30 bg-violet-500/20 px-2.5 py-1 font-mono text-[10px] tracking-wide text-violet-200 uppercase backdrop-blur-md">
                        Sample Showcase
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-blue-300 sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-zinc-300 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-all hover:bg-blue-400 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
