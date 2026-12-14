"use client";

import React from "react";
import { Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  const { about } = profileData;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={about.headline}
          description={about.intro}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative Bento Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <Reveal delay={0.05} className="sm:col-span-2">
              <div className="glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    My Development Journey
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {about.journey}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-card glass-card-hover h-full rounded-3xl p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    What I Specialize In
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {about.specialization}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass-card glass-card-hover h-full rounded-3xl p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Problem-Solving Approach
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {about.approach}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Stats & Soft Skills */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {about.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={0.08 * (idx + 1)}>
                  <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-5">
                    <span className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                      {stat.label}
                    </span>
                    <div className="mt-3 font-display text-2xl font-bold tracking-tight text-gradient-accent sm:text-3xl">
                      {stat.value}
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-zinc-400">
                      {stat.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <div className="glass-card rounded-3xl p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <Sparkles
                    className="h-4 w-4 text-violet-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                    Core Strengths &amp; Soft Skills
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
