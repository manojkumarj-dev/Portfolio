import React from "react";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-main)] py-10">
      <div className="container-pro">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[var(--text-primary)]">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--bg-card)] font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                {profile.initials}
              </span>
              <span>{profile.name}</span>
            </div>
            <p className="mt-1.5 text-[13px] text-[var(--text-muted)]">
              Software Engineer · Backend, AWS Cloud & AI/GenAI Engineering · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium text-[var(--text-secondary)]">
            <a href="#about" className="transition-colors hover:text-[var(--text-primary)]">
              About
            </a>
            <a href="#experience" className="transition-colors hover:text-[var(--text-primary)]">
              Experience
            </a>
            <a href="#skills" className="transition-colors hover:text-[var(--text-primary)]">
              Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
              Projects
            </a>
            <a href="#ai-journey" className="transition-colors hover:text-[var(--text-primary)]">
              AI Journey
            </a>
            <a href="#contact" className="transition-colors hover:text-[var(--text-primary)]">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.social.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.social.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.social.email.href}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 font-mono text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <span>{profile.availability}</span>
        </div>
      </div>
    </footer>
  );
}
