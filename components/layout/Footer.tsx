"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              ARVIND VARMA
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-lime-text)]">
              FULL-STACK / GENAI ENGINEER
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:justify-center">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <div className="flex md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] sm:flex-row">
          <span>© {year} Arvind Varma. Engineered with Next.js &amp; TypeScript.</span>
          <span>{profile.contact.location}</span>
        </div>
      </div>
    </footer>
  );
}
