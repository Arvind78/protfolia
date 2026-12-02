"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Mail,
  Download,
  Send,
  CheckCircle2,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please share a brief note (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const mailSubject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${profile.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-[var(--border-hairline)] pb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-lime-text)]">
            07 // CONTACT &amp; HIRING
          </span>
          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl"
          >
            <span className="block">{profile.contactHeadline[0]}</span>
            <span className="block text-[var(--accent-lime-text)]">
              {profile.contactHeadline[1]}
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels & Animated CTA */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Available for Full-Stack Engineer and GenAI Engineer roles,
                product engineering collaborations, and end-to-end architecture
                consulting.
              </p>

              {/* Direct Email Card */}
              <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Direct Email
                </span>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="font-mono text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--accent-lime)] underline-offset-4 sm:text-base"
                  >
                    {profile.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent-lime-text)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-muted)]">
                  <a
                    href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-lime-text)]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.contact.phone}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.contact.location}</span>
                  </span>
                </div>
              </div>

              {/* Channel Links */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-[var(--accent-lime-text)]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>

                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-[var(--accent-lime-text)]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>

            {/* Memorable Animated CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton className="w-full sm:w-auto">
                <a
                  href={profile.contact.resumePdfPath}
                  download={profile.contact.resumeFileName}
                  className="group flex w-full items-center justify-between gap-4 border border-[var(--accent-lime)] bg-[var(--accent-lime)] px-6 py-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-lime-ink)] transition-all hover:shadow-[6px_6px_0_0_var(--border-strong)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    <span>DOWNLOAD RESUME (PDF)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </MagneticButton>

              <Link
                href={profile.contact.resumePath}
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
              >
                <span>Web Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <div className="border-beam border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Send a Project or Role Brief
              </span>
              <span className="font-mono text-[11px] text-[var(--accent-lime-text)]">
                MAILTO + DIRECT DISPATCH
              </span>
            </div>

            {submitted ? (
              <div className="border border-[var(--accent-lime)]/40 bg-[var(--bg-canvas)] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-lime-text)]" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Email Draft Prepared
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Your default mail client has been triggered for{" "}
                      <span className="font-mono text-[var(--text-primary)]">
                        {profile.contact.email}
                      </span>
                      . If it didn&apos;t open automatically, you can email
                      directly or reset the form.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Mail App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: "", email: "", subject: "", message: "" });
                        }}
                        className="border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Recruiter / Founder Name"
                      className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)] focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--accent-orange)]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)] focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--accent-orange)]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Role or Project Topic
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Full-Stack Engineer Opportunity / GenAI Architecture"
                    className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share role details, engineering challenges, or timeline..."
                    className="mt-2 w-full resize-y border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)] focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="mt-1.5 font-mono text-[11px] text-[var(--accent-orange)]">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[var(--accent-lime)] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>COMPOSE &amp; SEND MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
