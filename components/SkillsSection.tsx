"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { skillCategories, type SkillIconName } from "@/data/skills";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const iconMap: Record<SkillIconName, React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  server: Server,
  database: Database,
  code: Code2,
  wrench: Wrench,
};

const accentStyles = {
  blue: {
    iconWrap: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    badgeHover: "hover:border-blue-400/40 hover:bg-blue-500/10",
    glow: "from-blue-500/15",
  },
  violet: {
    iconWrap: "border-violet-500/30 bg-violet-500/10 text-violet-400",
    badgeHover: "hover:border-violet-400/40 hover:bg-violet-500/10",
    glow: "from-violet-500/15",
  },
  cyan: {
    iconWrap: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    badgeHover: "hover:border-cyan-400/40 hover:bg-cyan-500/10",
    glow: "from-cyan-500/15",
  },
};

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="A versatile stack spanning analytics, AI, and web engineering."
          description="Structured for clarity and maintainability—easily updated anytime from the centralized skills data file."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon];
            const accent = accentStyles[category.accent];
            const isWide = idx === skillCategories.length - 1;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.06}
                className={cn(isWide && "md:col-span-2 lg:col-span-2")}
              >
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
                >
                  {/* Subtle Corner Gradient */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow
                    )}
                  />

                  <div className="relative z-10 mb-5 flex items-start gap-4">
                    <span
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                        accent.iconWrap
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={cn(
                          "flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 transition-colors duration-200",
                          accent.badgeHover
                        )}
                      >
                        <span className="text-sm font-medium text-zinc-100">
                          {skill.name}
                        </span>
                        {skill.level ? (
                          <span className="ml-2 font-mono text-[11px] text-zinc-400">
                            {skill.level}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
