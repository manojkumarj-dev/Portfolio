"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Cloud, Code2, Cpu, Info, Wrench } from "lucide-react";
import { skillCategories, SkillItem, SkillMaturity } from "@/data/skills";
import { SectionHeader } from "./SectionHeader";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  backend: Code2,
  cloud: Cloud,
  "ai-ml": Brain,
  genai: Cpu,
  tools: Wrench,
};

const maturityText: Record<SkillMaturity, string> = {
  Production: "text-[var(--accent-primary)]",
  "Hands-on": "text-[var(--accent-secondary)]",
  "Exploring & Building": "text-[var(--text-muted)]",
};

function SkillCard({
  skill,
  categoryId,
}: {
  skill: SkillItem;
  categoryId: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const showDetail = hovered || pinned;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => setPinned((prev) => !prev)}
      aria-expanded={showDetail}
      className={cn(
        "flex w-full flex-col justify-between rounded-[14px] border p-5 text-left transition-all duration-200",
        showDetail
          ? "border-[var(--accent-primary)] bg-[var(--bg-hover)]"
          : "border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)]"
      )}
    >
      <div className="flex w-full items-start justify-between gap-2">
        <span className="text-[15px] font-semibold text-[var(--text-primary)]">
          {skill.name}
        </span>
        <span
          className={cn(
            "shrink-0 font-mono text-[11px] font-medium",
            maturityText[skill.maturity]
          )}
        >
          {skill.maturity}
        </span>
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
        <Info className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
        <span>{showDetail ? "Usage context" : "Hover or tap for details"}</span>
      </div>

      <div
        key={`${categoryId}-${skill.name}`}
        className={cn(
          "overflow-hidden transition-all duration-200",
          showDetail ? "mt-3 max-h-36 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="border-t border-[var(--border)] pt-3 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
          {skill.usage}
        </p>
      </div>
    </button>
  );
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="section-spacing border-b border-[var(--border)] bg-[var(--bg-secondary)]/45"
    >
      <div className="container-pro">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="03 · Technical Skills"
            title="Engineering stack & technical depth."
            description="Organized by domain and real-world experience context. Hover or tap any card to view how each technology is used."
          />

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-[0.04em]">
            <span className="text-[var(--accent-primary)]">● Production</span>
            <span className="text-[var(--accent-secondary)]">● Hands-on</span>
            <span className="text-[var(--text-muted)]">● Exploring & Building</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-[10px] border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
              selectedCategory === "all"
                ? "border-[var(--accent-primary)] bg-[var(--bg-hover)] text-[var(--accent-primary)]"
                : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            )}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Code2;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-hover)] text-[var(--accent-primary)]"
                    : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Unified Category Containers */}
        <div className="mt-8 space-y-6">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: "easeOut" }}
                className="pro-card"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="text-[13px] text-[var(--text-muted)]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-muted)]">
                    {category.skills.length} items
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill) => (
                    <SkillCard
                      key={`${category.id}-${skill.name}`}
                      skill={skill}
                      categoryId={category.id}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
