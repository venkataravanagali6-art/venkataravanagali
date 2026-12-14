"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { profileData } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#060608]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-transparent font-mono text-xs font-bold text-white">
              {profileData.brandMark}
            </span>
            <div>
              <p className="font-display text-base font-semibold text-white">
                {profileData.name}
              </p>
              <p className="text-xs text-zinc-400">
                {profileData.title} • Data Analytics &amp; AI
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profileData.social.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
