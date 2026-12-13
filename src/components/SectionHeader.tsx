"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn("max-w-3xl", className)}
    >
      <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase sm:text-[12px]">
        {eyebrow}
      </div>
      <h2 className="font-[family-name:var(--font-display)] text-[30px] leading-[1.15] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[36px] lg:text-[42px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
