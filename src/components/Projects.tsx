"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { ProjectItem, projects } from "@/data/projects";
import { GitHubIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

function ProjectArchitectureModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[14px] border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.08em] uppercase">
              <span className="text-[var(--accent-primary)]">
                {`${project.number} · ${project.category}`}
              </span>
              <span className="text-[var(--text-muted)]">({project.status})</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-[22px] font-semibold text-[var(--text-primary)] sm:text-[24px]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
              <div className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Problem Statement
              </div>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
              <div className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Proposed Solution
              </div>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>System Architecture</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.architectureNodes.map((node, idx) => (
                <div
                  key={node.layer}
                  className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5"
                >
                  <div className="font-mono text-[10px] tracking-[0.06em] text-[var(--accent-primary)] uppercase">
                    0{idx + 1} · {node.layer}
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-[var(--text-primary)]">
                    {node.component}
                  </div>
                  <p className="mt-1.5 text-[12px] leading-[1.6] text-[var(--text-muted)]">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
              Key Features
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3 text-[13px] leading-[1.6] text-[var(--text-secondary)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-[10px] bg-[var(--accent-solid)] px-4 py-2 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-solid-hover)]"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="section-spacing border-b border-[var(--border)]">
      <div className="container-pro">
        <SectionHeader
          eyebrow="04 · Featured Projects"
          title="Selected architectures & upcoming builds."
          description="Proposed project blueprints across Generative AI, RAG pipelines, and AWS serverless backends. Each card includes system design details and links ready for repository publication."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
              className="pro-card pro-card-interactive flex flex-col justify-between"
            >
              <div>
                {/* Consistent 16:9 preview frame: actual screenshot when provided, clean schematic blueprint otherwise */}
                <div className="mb-5 aspect-video w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)]">
                  {project.screenshotUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                        <span>{`Architecture ${project.number}`}</span>
                        <span className="text-[var(--accent-primary)]">
                          {project.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {project.architectureNodes.map((node, i) => (
                          <div
                            key={node.layer}
                            className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-2"
                          >
                            <div className="font-mono text-[9px] text-[var(--text-muted)] uppercase">
                              0{i + 1} · {node.layer}
                            </div>
                            <div className="mt-0.5 truncate text-[12px] font-medium text-[var(--text-primary)]">
                              {node.component}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Category & Title */}
                <div className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  {project.category}
                </div>
                <h3 className="mt-2 text-[20px] leading-[1.3] font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Key Features
                  </div>
                  <ul className="space-y-2">
                    {project.keyFeatures.slice(0, 3).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-[13px] leading-[1.55] text-[var(--text-secondary)]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack & Actions */}
              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
                  >
                    <span>Architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span
                      title="Repository link will be added once published"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-[10px] border border-[var(--border)] px-3 py-2 text-[13px] text-[var(--text-muted)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repo Pending</span>
                    </span>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span
                      title="Live demo link will be added upon deployment"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-[10px] border border-[var(--border)] px-3 py-2 text-[13px] text-[var(--text-muted)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Demo Pending</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectArchitectureModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
