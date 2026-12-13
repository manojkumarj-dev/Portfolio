"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Wrench,
} from "lucide-react";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "./SectionHeader";

export function Resume() {
  return (
    <section id="resume" className="section-spacing border-b border-[var(--border)]">
      <div className="container-pro">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="08 · Resume"
            title="Curriculum Vitae."
            description="Structured summary of experience, skills, and project architecture concepts. Replace public/resume/Manoj_Kumar_Resume.pdf anytime to update the file."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resume.filePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
            >
              <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Preview PDF</span>
            </a>

            <a
              href={profile.resume.filePath}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent-solid)] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-solid-hover)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Structured Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pro-card mt-10 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <FileText className="h-3.5 w-3.5" />
                <span>Resume Overview · {profile.resume.lastUpdated}</span>
              </div>
              <h3 className="mt-2 text-[22px] font-semibold text-[var(--text-primary)] sm:text-[24px]">
                {profile.name}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                {profile.title}
              </p>
            </div>
            <div className="text-left font-mono text-[12px] text-[var(--text-secondary)] sm:text-right">
              <div>{profile.location}</div>
              <div className="mt-1 text-[var(--accent-primary)]">
                {profile.availability}
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  Professional Summary
                </h4>
                <div className="mt-3 space-y-2.5 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                  {profile.summary.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>Work Experience</span>
                </h4>
                {experiences.map((exp) => (
                  <div key={exp.id} className="mt-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-[15px] font-semibold text-[var(--text-primary)]">
                        {exp.role} — {exp.company}
                      </div>
                      <div className="font-mono text-[12px] text-[var(--text-muted)]">
                        {exp.period}
                      </div>
                    </div>
                    <div className="mt-0.5 text-[13px] text-[var(--accent-primary)]">
                      {exp.projectContext} · {exp.location}
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                      {exp.projectDescription}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Project Concepts</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {projects.map((proj) => (
                    <li
                      key={proj.id}
                      className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[14px] font-medium text-[var(--text-primary)]">
                          {proj.title}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {proj.status}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[12px] text-[var(--text-muted)]">
                        {proj.technologies.join(" · ")}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h4 className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Technical Skills</span>
                </h4>
                <div className="mt-3 space-y-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                        {cat.title}
                      </div>
                      <div className="mt-1 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                        {cat.skills.map((s) => s.name).join(", ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education</span>
                </h4>
                <div className="mt-3 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {profile.education.degree}
                  </div>
                  <div className="mt-0.5 text-[13px] text-[var(--accent-primary)]">
                    {profile.education.field}
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-muted)]">
                    {profile.education.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
