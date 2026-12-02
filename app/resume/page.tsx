"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Mail, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { educationEntries } from "@/data/education";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="bg-[var(--bg-canvas)] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Action Bar */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-lime-text)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.contact.resumePdfPath}
              download={profile.contact.resumeFileName}
              className="inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-lime)]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <article className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
          {/* Header */}
          <header className="border-b border-[var(--border-strong)] pb-6 print:border-neutral-300">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl print:text-black">
              {profile.name.toUpperCase()}
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-neutral-700">
              {profile.role}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-secondary)] print:text-neutral-700">
              <a href={`mailto:${profile.contact.email}`} className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profile.contact.email}</span>
              </a>
              <span>{profile.contact.phone}</span>
              <span>{profile.contact.location}</span>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>github.com/arvind78</span>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="border-b border-[var(--border-hairline)] py-6 print:border-neutral-200">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-black">
              Profile
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] print:text-neutral-800">
              {profile.heroIntro} Promoted from Frontend Developer to Full-Stack
              Engineer in 7 months at Cadillacs; authored 2 published npm
              packages and owned API hardening, Linux/Nginx/Caddy deployments,
              Razorpay webhook pipelines, and citation-backed RAG systems.
            </p>
          </section>

          {/* Experience */}
          <section className="border-b border-[var(--border-hairline)] py-6 print:border-neutral-200">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-black">
              Work Experience
            </h2>
            <div className="mt-4 space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)] print:text-black">
                      {exp.role} — {exp.company}
                      {exp.division ? ` (${exp.division})` : ""}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] print:text-neutral-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)] print:text-neutral-800">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="border-b border-[var(--border-hairline)] py-6 print:border-neutral-200">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-black">
              Key Projects &amp; Open Source
            </h2>
            <div className="mt-4 space-y-4">
              {projects.map((proj) => (
                <div key={proj.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] print:text-black">
                      {proj.title} — {proj.category}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] print:text-neutral-600">
                      {proj.technologies.join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)] print:text-neutral-800">
                    {proj.shortDescription}
                    {proj.featuredMetric ? ` (${proj.featuredMetric})` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="border-b border-[var(--border-hairline)] py-6 print:border-neutral-200">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-black">
              Technical Skills
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="text-xs leading-relaxed">
                  <span className="font-mono font-bold text-[var(--text-primary)] print:text-black">
                    {cat.title}:{" "}
                  </span>
                  <span className="text-[var(--text-secondary)] print:text-neutral-800">
                    {cat.items.map((i) => i.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="pt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)] print:text-black">
              Education &amp; Instruction
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {educationEntries.map((edu) => (
                <li
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--text-secondary)] print:text-neutral-800"
                >
                  <span>
                    <strong className="text-[var(--text-primary)] print:text-black">
                      {edu.credential}
                    </strong>{" "}
                    — {edu.institution}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)] print:text-neutral-600">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
