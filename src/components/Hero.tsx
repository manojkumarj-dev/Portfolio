"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const badges = [
  "Software Engineer",
  "Backend Engineering",
  "AWS Cloud",
  "AI / GenAI",
];

export function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-[var(--border)] pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <div className="container-pro">
        <div className="max-w-4xl">
          {/* Small introduction label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
              HELLO, I&apos;M MANOJ KUMAR
            </span>
            <span className="text-[var(--border)]" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Chennai, India · Open to Hybrid & Remote</span>
            </span>
          </motion.div>

          {/* Main headline: 36-42px mobile, 42-48px tablet, 64-76px desktop */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="font-[family-name:var(--font-display)] text-[38px] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px] lg:text-[68px]"
          >
            Building Scalable Software.{" "}
            <span className="block text-[var(--accent-primary)]">
              Engineering Intelligent Solutions.
            </span>
          </motion.h1>

          {/* Supporting description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[17px]"
          >
            Software Engineer with 2.6+ years of experience in backend development and AWS cloud technologies, currently expanding into AI and Generative AI engineering.
          </motion.p>

          {/* Professional badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-secondary)]"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2, ease: "easeOut" }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent-solid)] px-6 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-solid-hover)]"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={profile.resume.filePath}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] px-6 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
            >
              <Download className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Secondary social & engineering metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.25, ease: "easeOut" }}
            className="mt-12 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium text-[var(--text-secondary)]">
              <a
                href={profile.social.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[var(--accent-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.social.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[var(--accent-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.social.email.href}
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>

            <div className="font-mono text-[12px] text-[var(--text-muted)]">
              {profile.currentRole} @ {profile.currentCompany}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
