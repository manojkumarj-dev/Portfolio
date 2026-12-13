"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  Briefcase,
  GitCommitHorizontal,
  GitPullRequest,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const levelColors: Record<number, string> = {
  0: "bg-[var(--contrib-0)] border border-[var(--border)]",
  1: "bg-[var(--contrib-1)]",
  2: "bg-[var(--contrib-2)]",
  3: "bg-[var(--contrib-3)]",
  4: "bg-[var(--contrib-4)]",
};

export function Achievements() {
  const [lookupUsername, setLookupUsername] = useState(
    profile.github.isConfigured ? profile.github.username : ""
  );
  const [activeUsername, setActiveUsername] = useState<string | null>(
    profile.github.isConfigured ? profile.github.username : null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ghUser, setGhUser] = useState<GitHubUserResponse | null>(null);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);

  const fetchGitHubActivity = useCallback(async (username: string) => {
    const clean = username.trim();
    if (!clean) return;

    setLoading(true);
    setError(null);
    setActiveUsername(clean);

    try {
      const [userRes, contribRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(clean)}`),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(clean)}?y=last`
        ),
      ]);

      if (!userRes.ok) {
        throw new Error(
          userRes.status === 404
            ? `GitHub user "${clean}" was not found.`
            : "Unable to fetch GitHub profile right now."
        );
      }

      const userData: GitHubUserResponse = await userRes.json();
      setGhUser(userData);

      if (contribRes.ok) {
        const contribData: ContributionsResponse = await contribRes.json();
        const days = contribData.contributions ?? [];
        setContributions(days.slice(-140));
        setTotalLastYear(contribData.total?.lastYear ?? null);
      } else {
        setContributions([]);
        setTotalLastYear(null);
      }
    } catch (err) {
      setGhUser(null);
      setContributions([]);
      setTotalLastYear(null);
      setError(
        err instanceof Error ? err.message : "Failed to load GitHub activity."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!profile.github.isConfigured || !profile.github.username) return;
    const timer = setTimeout(() => {
      void fetchGitHubActivity(profile.github.username);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchGitHubActivity]);

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lookupUsername.trim()) {
      fetchGitHubActivity(lookupUsername);
    }
  };

  const verifiedStats = [
    {
      label: "Pull Requests",
      metric: profile.metrics.pullRequests,
      sublabel: "Code reviews, feature branches, and production merges",
      icon: GitPullRequest,
    },
    {
      label: "GitHub Contributions",
      metric: profile.metrics.githubContributions,
      sublabel: "Commits and repository contributions across projects",
      icon: GitCommitHorizontal,
    },
    {
      label: "Professional Experience",
      metric: `${profile.metrics.yearsExperience} Years`,
      sublabel: "Production backend and AWS cloud software engineering",
      icon: Briefcase,
    },
  ];

  return (
    <section id="activity" className="section-spacing border-b border-[var(--border)]">
      <div className="container-pro">
        <SectionHeader
          eyebrow="06 · Engineering Activity"
          title="Verified metrics & GitHub integration."
          description="Pull requests and GitHub contributions are tracked separately. Live GitHub contribution data connects directly to public GitHub APIs."
        />

        {/* 3 Separate Verified Metric Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {verifiedStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: "easeOut" }}
                className="pro-card pro-card-interactive"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Verified
                  </span>
                </div>
                <div className="mt-5 text-[32px] font-semibold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-[36px]">
                  {stat.metric}
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </div>
                <p className="mt-1 text-[13px] leading-[1.6] text-[var(--text-muted)]">
                  {stat.sublabel}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Live GitHub Profile Integration Panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
          className="pro-card mt-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <GitHubIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  Live GitHub Contribution Integration
                </h3>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  {profile.github.isConfigured
                    ? `Connected to github.com/${profile.github.username}`
                    : "Configured with placeholder handle until GitHub username is updated in src/data/profile.ts."}
                </p>
              </div>
            </div>

            <form
              onSubmit={handlePreviewSubmit}
              className="flex flex-wrap items-center gap-2"
            >
              <label htmlFor="gh-username-input" className="sr-only">
                GitHub username
              </label>
              <input
                id="gh-username-input"
                type="text"
                value={lookupUsername}
                onChange={(e) => setLookupUsername(e.target.value)}
                placeholder="Test public GitHub handle..."
                className="w-56 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 font-mono text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !lookupUsername.trim()}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2 text-[12px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--accent-primary)] disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" />
                )}
                <span>Fetch Live</span>
              </button>
            </form>
          </div>

          {!activeUsername && !loading && !error && (
            <div className="mt-5 flex items-start gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
              <Activity className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Awaiting GitHub Username Configuration
                </div>
                <p className="mt-1 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                  No mock contribution chart is rendered. Set{" "}
                  <code className="font-mono text-[12px] text-[var(--accent-primary)]">
                    profile.github.username
                  </code>{" "}
                  and{" "}
                  <code className="font-mono text-[12px] text-[var(--accent-primary)]">
                    isConfigured: true
                  </code>{" "}
                  in <code className="font-mono text-[12px]">src/data/profile.ts</code>, or enter any public GitHub username above to test live fetching.
                </p>
              </div>
            </div>
          )}

          {loading && (
            <div className="mt-6 flex items-center gap-2.5 text-[14px] text-[var(--text-secondary)]">
              <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-primary)]" />
              <span>Fetching live GitHub profile and public contributions...</span>
            </div>
          )}

          {error && (
            <div className="mt-6 flex items-center gap-2.5 rounded-[10px] border border-red-500/30 bg-red-500/10 p-4 text-[13px] text-red-700 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {ghUser && !loading && (
            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ghUser.avatar_url}
                    alt={`${ghUser.login} avatar`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full border border-[var(--border)]"
                  />
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {ghUser.name || ghUser.login}
                    </div>
                    <a
                      href={ghUser.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[12px] text-[var(--accent-primary)] hover:underline"
                    >
                      @{ghUser.login}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-5 font-mono text-[12px]">
                  <div>
                    <span className="text-[var(--text-muted)]">Public Repos: </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {ghUser.public_repos}
                    </span>
                  </div>
                  {totalLastYear !== null && (
                    <div>
                      <span className="text-[var(--text-muted)]">Last 12 Months: </span>
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {totalLastYear} contributions
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {contributions.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>Public Contribution Calendar (Last 20 Weeks)</span>
                    <span>Live API Data</span>
                  </div>
                  <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto rounded-[12px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5">
                    {contributions.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.date}: ${day.count} contributions`}
                        className={`h-3 w-3 rounded-[2px] ${levelColors[day.level]}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
