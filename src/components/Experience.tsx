"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="section-spacing border-b border-[var(--border)]">
      <div className="container-pro">
        <SectionHeader
          eyebrow="02 · Experience"
          title="Production software engineering."
          description="Delivering reliable backend services, cloud-native workflows, and automated deployment pipelines in regulated financial software."
        />

        <div className="relative mt-12 pl-6 sm:pl-9">
          {/* Subtle vertical timeline rule */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-[var(--border)] sm:left-3"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
                className="relative"
              >
                {/* Clean timeline marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-main)] sm:-left-[28px]"
                />

                <div className="pro-card pro-card-interactive sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-start">
                    <div>
                      <div className="font-mono text-[12px] font-medium text-[var(--accent-primary)]">
                        {exp.period}
                      </div>
                      <h3 className="mt-1.5 text-[20px] font-semibold tracking-tight text-[var(--text-primary)] sm:text-[22px]">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[var(--text-secondary)]">
                        <span className="font-medium text-[var(--text-primary)]">
                          {exp.company}
                        </span>
                        <span className="text-[var(--border)]" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5">
                      <div className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                        Project Context
                      </div>
                      <div className="mt-0.5 text-[14px] font-medium text-[var(--text-primary)]">
                        {exp.projectContext}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16px]">
                    {exp.projectDescription}
                  </p>

                  <div className="mt-7">
                    <h4 className="mb-3.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                      Key Responsibilities
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {exp.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[var(--text-secondary)]"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[var(--border)] pt-5">
                    <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                      Technologies & Tooling
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
