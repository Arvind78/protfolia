"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronDown, Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "cadillacs-fullstack": true,
    "cadillacs-frontend": true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = experiences.every((exp) => expandedIds[exp.id]);
  const toggleAll = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    for (const exp of experiences) {
      updated[exp.id] = nextState;
    }
    setExpandedIds(updated);
  };

  return (
    <section
      id="experience"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="WORK EXPERIENCE"
          title="Interactive Engineering Resume"
          subtitle="Chronological production history focused on full-stack ownership, API architecture, cloud infrastructure, and rapid progression."
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)]">
            <Award className="h-4 w-4 text-[var(--accent-lime-text)]" aria-hidden="true" />
            <span>Promoted Frontend Developer → Full-Stack Engineer in 7 months</span>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="border border-[var(--border-strong)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)]"
          >
            {allExpanded ? "Collapse Details" : "Expand All Details"}
          </button>
        </div>

        {/* Chronological Editorial Resume Rows */}
        <div className="relative border-t border-[var(--border-strong)]">
          {experiences.map((exp, idx) => {
            const isOpen = Boolean(expandedIds[exp.id]);

            return (
              <motion.article
                key={exp.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 transition-colors hover:bg-[var(--bg-elevated)]/60"
              >
                <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
                  {/* Left Timeline Column */}
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                          EXP {exp.index}
                        </span>
                        <span className="border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {exp.durationNote}
                        </span>
                      </div>

                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                        {exp.period} · {exp.location}
                      </p>

                      <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                        {exp.company}
                      </h3>
                      {exp.division ? (
                        <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                          {exp.division}
                        </p>
                      ) : null}
                    </div>

                    {exp.promoted ? (
                      <div className="inline-flex w-fit items-center gap-1.5 border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-lime-text)]">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>7-Month Promotion</span>
                      </div>
                    ) : null}
                  </div>

                  {/* Right Role, Expandable Responsibilities & Stack */}
                  <div className="lg:col-span-8 lg:pl-2">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h4 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {exp.role}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {exp.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isOpen}
                        aria-controls={`exp-panel-${exp.id}`}
                        className="inline-flex shrink-0 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                      >
                        <span>{isOpen ? "Hide Scope" : "Show Scope"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`exp-panel-${exp.id}`}
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
                            {exp.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-lime-text)]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    {/* Technology Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
