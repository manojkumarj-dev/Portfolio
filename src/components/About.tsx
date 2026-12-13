"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Compass, Layers, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";

const quickFacts = [
  {
    icon: Briefcase,
    label: "Current Organization",
    value: `${profile.currentCompany} · ${profile.currentRole}`,
  },
  {
    icon: Layers,
    label: "Core Foundation",
    value: "2.6+ Years in Backend Systems, Serverless AWS & CI/CD",
  },
  {
    icon: Compass,
    label: "Engineering Direction",
    value: "Expanding from Cloud Backend Engineering into AI & GenAI",
  },
  {
    icon: MapPin,
    label: "Location & Availability",
    value: `${profile.location} · ${profile.availability}`,
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section-spacing border-b border-[var(--border)] bg-[var(--bg-secondary)]/45"
    >
      <div className="container-pro">
        <SectionHeader
          eyebrow="01 · About Me"
          title="A little about my engineering journey."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-5 text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16px] lg:col-span-7"
          >
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="pro-card">
              <h3 className="mb-5 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Engineering Snapshot
              </h3>
              <div className="space-y-4">
                {quickFacts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[12px] font-medium text-[var(--text-muted)]">
                        {label}
                      </div>
                      <div className="mt-0.5 text-[14px] font-medium text-[var(--text-primary)]">
                        {value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
