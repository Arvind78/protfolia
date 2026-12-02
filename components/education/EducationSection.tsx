import React from "react";
import { GraduationCap } from "lucide-react";
import { educationEntries } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="EDUCATION & INSTRUCTION"
          title="Academic & Technical Foundation"
          subtitle="Formal credentials, structured engineering training, and foundational computer instruction experience."
        />

        <div className="border-t border-[var(--border-strong)]">
          {educationEntries.map((entry) => (
            <article
              key={entry.id}
              className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] py-7 transition-colors hover:bg-[var(--bg-canvas)]/60 sm:px-4 md:grid-cols-12 md:items-start"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono text-xs font-bold text-[var(--accent-lime-text)]">
                  {entry.index}
                </span>
                <span className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  {entry.category}
                </span>
              </div>

              <div className="md:col-span-6">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {entry.credential}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                      {entry.institution}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {entry.period}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-[var(--text-muted)]">
                  {entry.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
