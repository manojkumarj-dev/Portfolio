"use client";

import React from "react";
import { motion } from "framer-motion";
import { Binary, Code, ExternalLink, GitFork } from "lucide-react";
import { dsaTopics } from "@/data/journey";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";

export function DSA() {
  return (
    <section
      id="dsa"
      className="section-spacing border-b border-[var(--border)] bg-[var(--bg-secondary)]/45"
    >
      <div className="container-pro">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="07 · DSA & Problem Solving"
              title="Algorithmic fundamentals & practice."
              description="Consistent practice across core data structures and algorithmic patterns to strengthen time/space complexity analysis and system efficiency."
            />

            <div className="mt-7 space-y-3.5">
              <a
                href={profile.social.leetcode.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pro-card pro-card-interactive flex items-center justify-between !p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                    <Code className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                      LeetCode Profile
                    </div>
                    <div className="font-mono text-[12px] text-[var(--text-muted)]">
                      {profile.social.leetcode.handle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
              </a>

              <a
                href={profile.social.dsaRepo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pro-card pro-card-interactive flex items-center justify-between !p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                    <GitFork className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                      DSA Solutions Repository
                    </div>
                    <div className="font-mono text-[12px] text-[var(--text-muted)]">
                      {profile.social.dsaRepo.handle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pro-card lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <Binary className="h-4 w-4" />
                <span>Core Topics</span>
              </div>
              <span className="font-mono text-[12px] text-[var(--text-muted)]">
                {dsaTopics.length} areas
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {dsaTopics.map((topic) => (
                <div
                  key={topic.name}
                  className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 transition-colors duration-200 hover:border-[var(--border-hover)]"
                >
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {topic.name}
                  </div>
                  <p className="mt-1 text-[12px] leading-[1.55] text-[var(--text-muted)]">
                    {topic.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
