"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Info, Mail, MapPin, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please provide a brief subject.";
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = "Please enter a message (at least 15 characters).";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setPreparedMailto(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bodyText = `Hi Manoj,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n(${form.email.trim()})`;
    const mailtoHref = `mailto:${profile.social.email.handle}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${profile.social.email.handle}\nSubject: ${form.subject}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access denied
    }
  };

  return (
    <section
      id="contact"
      className="section-spacing bg-[var(--bg-secondary)]/45"
    >
      <div className="container-pro">
        <SectionHeader
          eyebrow="09 · Contact"
          title="Have an interesting opportunity or engineering challenge?"
          description="I'm always interested in connecting with engineers, recruiters and teams building meaningful technology."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={profile.social.email.href}
              className="pro-card pro-card-interactive flex items-center gap-3.5 !p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[12px] text-[var(--text-muted)]">Email</div>
                <div className="font-mono text-[14px] text-[var(--text-primary)]">
                  {profile.social.email.handle}
                </div>
              </div>
            </a>

            <a
              href={profile.social.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pro-card pro-card-interactive flex items-center gap-3.5 !p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                <LinkedInIcon className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[12px] text-[var(--text-muted)]">LinkedIn</div>
                <div className="font-mono text-[14px] text-[var(--text-primary)]">
                  {profile.social.linkedin.handle}
                </div>
              </div>
            </a>

            <a
              href={profile.social.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pro-card pro-card-interactive flex items-center gap-3.5 !p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[12px] text-[var(--text-muted)]">GitHub</div>
                <div className="font-mono text-[14px] text-[var(--text-primary)]">
                  {profile.social.github.handle}
                </div>
              </div>
            </a>

            <div className="pro-card flex items-center gap-3.5 !p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[12px] text-[var(--text-muted)]">Location</div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Chennai, India
                </div>
                <div className="text-[12px] text-[var(--text-muted)]">
                  {profile.availability}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: 0.06, ease: "easeOut" }}
            className="pro-card sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 text-[12px] text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 text-[12px] text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-[13px] font-medium text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Backend / Cloud / AI Engineering Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1 text-[12px] text-red-600 dark:text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13px] font-medium text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, team, or engineering problem..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 text-[12px] text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-start gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 text-[12px] leading-[1.6] text-[var(--text-muted)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>
                  This portfolio validates your input locally and opens your default email client via{" "}
                  <code className="font-mono text-[11px]">mailto:</code> (no external form backend is configured yet).
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent-solid)] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-solid-hover)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>

                {preparedMailto && (
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Formatted Message</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
