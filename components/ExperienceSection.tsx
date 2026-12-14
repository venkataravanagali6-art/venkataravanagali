"use client";

import React from "react";
import { Award, Briefcase, Calendar, GraduationCap } from "lucide-react";
import { timelineData } from "@/data/experience";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Education"
          title="Hands-on industry training & academic excellence."
          description="Grounded in practical Data Analytics with AI experience and strong Computer Science foundations."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-transparent sm:left-7"
          />

          <div className="space-y-10">
            {timelineData.map((item, idx) => {
              const isExperience = item.type === "experience";
              return (
                <Reveal key={item.id} delay={idx * 0.1}>
                  <div className="relative pl-14 sm:pl-20">
                    {/* Timeline Node */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute top-6 left-1 flex h-8 w-8 items-center justify-center rounded-full border shadow-lg sm:left-2.5 sm:h-9 sm:w-9",
                        isExperience
                          ? "border-blue-400/50 bg-[#0d1526] text-blue-400 shadow-blue-500/25"
                          : "border-violet-400/50 bg-[#171128] text-violet-400 shadow-violet-500/25"
                      )}
                    >
                      {isExperience ? (
                        <Briefcase className="h-4 w-4" />
                      ) : (
                        <GraduationCap className="h-4 w-4" />
                      )}
                    </div>

                    {/* Timeline Card */}
                    <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium uppercase",
                                isExperience
                                  ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                                  : "border-violet-500/30 bg-violet-500/10 text-violet-300"
                              )}
                            >
                              {isExperience ? "Experience" : "Education"}
                            </span>
                            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] text-emerald-300">
                              {item.badge}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-blue-300 sm:text-base">
                            {item.organization}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300">
                          <Calendar
                            className="h-3.5 w-3.5 text-zinc-400"
                            aria-hidden="true"
                          />
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                        {item.summary}
                      </p>

                      {/* Responsibilities */}
                      <div className="mt-6">
                        <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                          {isExperience ? "Key Responsibilities" : "Academic Focus"}
                        </h4>
                        <ul className="space-y-2.5">
                          {item.responsibilities.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Achievements */}
                      {item.achievements.length > 0 ? (
                        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                          <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                            <Award className="h-4 w-4" aria-hidden="true" />
                            <span>Achievements</span>
                          </div>
                          <ul className="space-y-1.5">
                            {item.achievements.map((achievement) => (
                              <li
                                key={achievement}
                                className="text-xs leading-relaxed text-zinc-300 sm:text-sm"
                              >
                                • {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
