"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Layers,
  Check,
  GitBranch,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectGallery } from "@/components/gallery/ProjectGallery";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { NpmPackageShowcase } from "./NpmPackageShowcase";
import { LighthouseAuditStrip } from "./LighthouseAuditStrip";
import { GitHubIcon } from "@/components/ui/BrandIcons";

type FilterGroup = "all" | ProjectItem["filterGroup"];

const filterTabs: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "fullstack", label: "Full-Stack & Web3" },
  { id: "genai", label: "GenAI / RAG" },
  { id: "npm", label: "NPM Packages" },
];

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [openArchSlug, setOpenArchSlug] = useState<string | null>("rag-assistant");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("all");

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesGroup =
        activeGroup === "all" || project.filterGroup === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.category,
        project.shortDescription,
        project.roleScope,
        ...project.platforms,
        ...project.technologies,
        ...project.features,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, activeGroup]);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="FEATURED PROJECTS"
          title="Shipped Products, AI Pipelines & Open Source"
          subtitle="Production engineering case studies spanning multi-platform Web & Mobile ERP, Web3 sports predictions, Retrieval-Augmented Generation, and animated TypeScript npm SDKs."
        />

        {/* Exact-Bordered Search & Filter Control Bar */}
        <div className="mb-10 grid grid-cols-1 gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 lg:grid-cols-12 lg:items-center">
          {/* Search Input inside crisp architectural border */}
          <div className="relative lg:col-span-6">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title, stack, or capability
            </label>
            <div className="flex items-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] transition-colors focus-within:border-[var(--accent-lime)]">
              <Search
                className="ml-3.5 h-4 w-4 shrink-0 text-[var(--accent-lime-text)]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search case studies, stack (Go, RAG, Next.js, Arweave)..."
                className="w-full bg-transparent px-3 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="mr-2 flex h-6 w-6 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-muted)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-6 lg:justify-end">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {filterTabs.map((tab) => {
                const count =
                  tab.id === "all"
                    ? projects.length
                    : projects.filter((p) => p.filterGroup === tab.id).length;
                const active = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`relative border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      active
                        ? "border-[var(--accent-lime)] font-bold text-[var(--accent-lime-ink)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="project-filter-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[var(--accent-lime)]"
                      />
                    ) : null}
                    <span className="relative z-10">
                      {tab.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick-Jump Editorial Index */}
        <nav
          aria-label="Project Quick Jump"
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border-hairline)] py-3"
        >
          <div className="flex flex-wrap gap-2">
            {filteredProjects.map((p) => (
              <a
                key={p.slug}
                href={`#project-${p.slug}`}
                className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <span className="text-[var(--accent-lime-text)]">{p.index}</span>
                <span>{p.title}</span>
              </a>
            ))}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Showing {filteredProjects.length} of {projects.length}
          </span>
        </nav>

        {filteredProjects.length === 0 ? (
          <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="font-display text-xl font-bold text-[var(--text-primary)]">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
              Try searching for React, Go, FastAPI, Arweave, or reset filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveGroup("all");
              }}
              className="mt-5 border border-[var(--accent-lime)] bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-24">
            {filteredProjects.map((project, idx) => {
              const isOrange = project.accent === "orange";
              const accentText = isOrange
                ? "text-[var(--accent-orange)]"
                : "text-[var(--accent-lime-text)]";
              const accentBorder = isOrange
                ? "border-[var(--accent-orange)]/60"
                : "border-[var(--accent-lime)]/60";
              const showArch = openArchSlug === project.slug;

              return (
                <motion.article
                  key={project.slug}
                  id={`project-${project.slug}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`border border-[var(--border-strong)] bg-[var(--bg-surface)]/45 ${
                    idx === 0 || project.kind === "npm-package" ? "border-beam" : ""
                  }`}
                >
                  {/* Top Editorial Project Masthead */}
                  <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] p-6 sm:p-8 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`font-mono text-sm font-bold tracking-widest ${accentText}`}
                        >
                          PROJECT {project.index}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                          // {project.category}
                        </span>
                        {project.featuredMetric ? (
                          <span
                            className={`border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${accentBorder} ${accentText}`}
                          >
                            {project.featuredMetric}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
                        {project.shortDescription}
                      </p>
                      {project.slug === "philblocks" ? (
                        <LighthouseAuditStrip />
                      ) : null}
                    </div>

                    {/* Platform Badges + Primary Case Study Action */}
                    <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                      <div className="flex flex-wrap gap-1.5 lg:justify-end">
                        {project.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)]"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.links.github ? (
                          <a
                            href={project.links.github.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>{project.links.github.label}</span>
                          </a>
                        ) : null}

                        {project.links.live ? (
                          <a
                            href={project.links.live.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.links.live.label}</span>
                          </a>
                        ) : null}

                        <Link
                          href={`/projects/${project.slug}`}
                          data-cursor-label="OPEN"
                          className="inline-flex items-center gap-1.5 bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5"
                        >
                          <span>Full Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* NPM Package Animated Flow + Output Showcase OR Product Screenshot Gallery */}
                  <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-6 sm:p-8">
                    {project.kind === "npm-package" && project.npmDemo ? (
                      <NpmPackageShowcase
                        demo={project.npmDemo}
                        accent={project.accent}
                      />
                    ) : (
                      <ProjectGallery
                        projectTitle={project.title}
                        screenshots={project.screenshots}
                        layout={
                          project.slug === "philblocks" || project.slug === "playrz"
                            ? "carousel"
                            : "editorial"
                        }
                        accent={project.accent}
                      />
                    )}
                  </div>

                  {/* Problem / Solution / Features / Tech Stack Grid */}
                  <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                    <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                          01 // Problem Statement
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {project.problemStatement}
                        </p>
                      </div>

                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                          02 // Solution &amp; Engineering Decisions
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                          {project.solutionOverview}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {project.engineeringDecisions.map((decision) => (
                            <li
                              key={decision}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`}
                                aria-hidden="true"
                              />
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
                      <div className="space-y-6">
                        <div>
                          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Key Capabilities</span>
                          </span>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]"
                              >
                                {feat}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                            Technology Stack
                          </span>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {project.architecture ? (
                        <div className="border-t border-[var(--border-hairline)] pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenArchSlug(showArch ? null : project.slug)
                            }
                            aria-expanded={showArch}
                            className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                          >
                            <GitBranch className="h-3.5 w-3.5 text-[var(--accent-lime-text)]" />
                            <span>
                              {showArch
                                ? "Hide System Architecture"
                                : "View System Architecture"}
                            </span>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Expandable Architecture Diagram */}
                  {project.architecture && showArch ? (
                    <div className="border-t border-[var(--border-hairline)] p-6 sm:p-8">
                      <ArchitectureDiagram architecture={project.architecture} />
                    </div>
                  ) : null}
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
