"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { profileData } from "@/data/profile";

export function HeroSection() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % profileData.rotatingTaglines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-24"
    >
      {/* Subtle Ambient Background Orbs & Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dot-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.3, 0.45, 0.3],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.22, 0.38, 0.22],
                }
          }
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-violet-600/20 blur-[130px]"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          {/* Availability Badge */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profileData.availabilityText}</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="mb-2 font-mono text-sm tracking-wider text-blue-400 sm:text-base">
              Hi, I&apos;m {profileData.name}
            </p>
            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
              <span className="text-gradient-accent">{profileData.title}</span>
            </h1>
          </motion.div>

          {/* Animated Rotating Tagline */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 flex min-h-[3.25rem] items-center sm:min-h-[2.75rem]"
          >
            <span className="mr-2.5 font-mono text-sm text-zinc-500 sm:text-base">
              &gt;_
            </span>
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={profileData.rotatingTaglines[taglineIndex]}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="font-display text-lg font-medium text-zinc-200 sm:text-xl md:text-2xl"
                >
                  {profileData.rotatingTaglines[taglineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Short Intro */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profileData.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(59,130,246,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-8px_rgba(139,92,246,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-base"
            >
              <span>View My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={profileData.resumeUrl}
              download
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-base"
            >
              <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs tracking-wider text-zinc-500 uppercase">
              Connect
            </span>
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profileData.social.email}`}
              aria-label="Send Email"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Visual Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Outer ambient rim */}
            <div
              aria-hidden="true"
              className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-blue-500/35 via-violet-500/20 to-transparent opacity-60 blur-xl"
            />

            <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
              {profileData.profileImage ? (
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={profileData.profileImage}
                    alt={`${profileData.name} portrait`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400">
                      architecture.ts
                    </span>
                  </div>

                  {/* Abstract Neural & Analytics Visual */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0F] p-4">
                    <Image
                      src="/images/hero-abstract-visual.svg"
                      alt="Abstract data analytics and AI architecture visual"
                      width={520}
                      height={320}
                      priority
                      className="h-auto w-full rounded-xl"
                    />
                  </div>

                  {/* Code Snippet Card */}
                  <div className="rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-zinc-300">
                    <div className="flex items-center gap-2 text-blue-400">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>developer_profile.py</span>
                    </div>
                    <pre className="mt-2.5 overflow-x-auto text-[11px] text-zinc-300 sm:text-xs">
                      <code>{`stack = ["Python", "SQL", "Power BI", "Next.js"]
focus = ["Data Analytics", "GenAI", "Agentic AI"]
cgpa  = 9.29  # B.Tech CSE (2025 - Present)`}</code>
                    </pre>
                  </div>

                  {/* Bottom Highlight Pills */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                      <BrainCircuit
                        className="mx-auto mb-1 h-4 w-4 text-violet-400"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[11px] font-semibold text-white">
                        Gen &amp; Agentic AI
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                      <Database
                        className="mx-auto mb-1 h-4 w-4 text-blue-400"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[11px] font-semibold text-white">
                        SQL &amp; Power BI
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                      <Sparkles
                        className="mx-auto mb-1 h-4 w-4 text-cyan-400"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[11px] font-semibold text-white">
                        9.29 CGPA
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
