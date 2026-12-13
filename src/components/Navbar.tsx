"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "ai-journey", label: "AI Journey" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg-main)]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="container-pro flex h-16 items-center justify-between"
      >
        {/* Minimal MK monogram logo */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-3 text-[14px] font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] font-mono text-[12px] font-semibold tracking-wider text-[var(--accent-primary)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-[8px] px-3 py-1.5 text-[14px] font-medium transition-colors duration-200",
                    isActive
                      ? "bg-[var(--bg-hover)] text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>

          <a
            href={profile.resume.filePath}
            download={profile.resume.fileName}
            className="hidden items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--border)] bg-[var(--bg-main)]/95 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={cn(
                      "block rounded-[10px] border px-3 py-2 text-[14px] font-medium transition-colors duration-200",
                      isActive
                        ? "border-[var(--accent-primary)] bg-[var(--bg-hover)] text-[var(--accent-primary)]"
                        : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={profile.resume.filePath}
            download={profile.resume.fileName}
            onClick={handleLinkClick}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent-solid)] px-4 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-solid-hover)]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  );
}
