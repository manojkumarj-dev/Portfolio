"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, Layers, Server } from "lucide-react";
import { aiRoadmapStages } from "@/data/journey";
import { SectionHeader } from "./SectionHeader";

const stageIcons = [BookOpen, Cpu, Layers, Server];

export function AIJourney() {
  return (
    <section
      id="ai-journey"
      className="section-spacing border-b border-[var(--border)] bg-[var(--bg-secondary)]/45"
    >
      <div className="container-pro">
        <SectionHeader
          eyebrow="05 · AI Engineering Journey"
          title="Structured roadmap into AI & GenAI systems."
          description="Progression from Python data science and deep learning fundamentals to LLM architectures, RAG workflows, and cloud deployment."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {aiRoadmapStages.map((stage, idx) => {
            const Icon = stageIcons[idx % stageIcons.length];
            const isBridgeStage = stage.stage === "04";

            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: "easeOut" }}
                className="pro-card pro-card-interactive flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--accent-primary)] uppercase">
                        Stage {stage.stage}
                      </span>
                    </div>

                    <span
                      className={
                        isBridgeStage
                          ? "font-mono text-[11px] font-medium text-[var(--accent-primary)]"
                          : "font-mono text-[11px] font-medium text-[var(--text-muted)]"
                      }
                    >
                      {stage.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[20px] font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                    {stage.summary}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {stage.topics.map((topic) => (
                      <div
                        key={topic.name}
                        className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5"
                      >
                        <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                          {topic.name}
                        </div>
                        <p className="mt-1 text-[12px] leading-[1.55] text-[var(--text-muted)]">
                          {topic.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
