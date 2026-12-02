import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Terminal,
  GitCommitHorizontal,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectGallery } from "@/components/gallery/ProjectGallery";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { NpmPackageShowcase } from "./NpmPackageShowcase";
import { LighthouseAuditStrip } from "./LighthouseAuditStrip";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  return (
    <main className="bg-[var(--bg-canvas)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-lime-text)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            ENGINEERING CASE STUDY // {project.index}
          </span>
        </div>

        {/* Masthead */}
        <header className="grid grid-cols-1 gap-8 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                {project.category}
              </span>
              {project.featuredMetric ? (
                <span className="border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent-lime-text)]">
                  {project.featuredMetric}
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {project.shortDescription}
            </p>
            {project.slug === "philblocks" ? <LighthouseAuditStrip /> : null}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {platform}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {project.links.github ? (
                <a
                  href={project.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{project.links.github.label}</span>
                </a>
              ) : null}

              {project.links.live ? (
                <a
                  href={project.links.live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{project.links.live.label}</span>
                </a>
              ) : null}
            </div>
          </div>
        </header>

        {/* Executive Spec Strip */}
        <section
          aria-label="Case Study Specifications"
          className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-x border-b border-[var(--border-strong)] bg-[var(--bg-surface)]/55 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          <div className="p-5 sm:border-b lg:border-b-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Role &amp; Ownership
            </span>
            <p className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
              {project.roleScope}
            </p>
          </div>
          <div className="p-5 sm:border-b lg:border-b-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Category
            </span>
            <p className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
              {project.category}
            </p>
          </div>
          <div className="p-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Target Platforms
            </span>
            <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
              {project.platforms.join(" · ")}
            </p>
          </div>
          <div className="p-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Key Outcome
            </span>
            <p className="mt-2 font-mono text-xs font-semibold text-[var(--accent-lime-text)]">
              {project.featuredMetric || "Production Shipped"}
            </p>
          </div>
        </section>

        {/* Interactive Showcase: Animated NPM Flow & Output OR Product Screenshots */}
        <section
          aria-label={
            project.kind === "npm-package"
              ? "Interactive Package Flow and Execution Output"
              : "Project Media"
          }
          className="py-10"
        >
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
        </section>

        {/* Deep Case Study Body */}
        <section className="grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] py-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                01 // Problem Statement
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {project.problemStatement}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                02 // Solution &amp; Architecture Strategy
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                {project.solutionOverview}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                03 // Key Engineering Decisions
              </h2>
              <ul className="mt-4 space-y-3">
                {project.engineeringDecisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-lime-text)]"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engineering Trade-offs */}
            {project.tradeoffs.length > 0 ? (
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                  04 // Architectural Trade-offs &amp; Outcomes
                </h2>
                <div className="mt-4 space-y-4">
                  {project.tradeoffs.map((item) => (
                    <div
                      key={item.challenge}
                      className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5"
                    >
                      <div className="flex items-start gap-2.5">
                        <GitCommitHorizontal
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-orange)]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Challenge
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                            {item.challenge}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Decision
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                            {item.decision}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-lime-text)]">
                            Verified Outcome
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                            {item.outcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            {project.openSourceMeta ? (
              <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-lime-text)]">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>NPM Package Details</span>
                </div>
                <p className="mt-3 font-mono text-lg font-bold text-[var(--text-primary)]">
                  {project.openSourceMeta.packageName}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  Language: {project.openSourceMeta.language}
                </p>
                <div className="mt-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]">
                  $ {project.openSourceMeta.installCommand}
                </div>
              </div>
            ) : null}

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Implemented Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] pb-2 font-mono text-xs text-[var(--text-primary)] last:border-b-0 last:pb-0"
                  >
                    <span className="h-1.5 w-1.5 bg-[var(--accent-lime)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Technology Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Architecture Diagram */}
        {project.architecture ? (
          <section className="border-t border-[var(--border-hairline)] py-12">
            <ArchitectureDiagram architecture={project.architecture} />
          </section>
        ) : null}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project Case Study Navigation"
          className="grid grid-cols-1 gap-4 border-t border-[var(--border-strong)] pt-10 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-lime)]"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Case Study</span>
              </span>
              <span className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime-text)]">
                {prevProject.index} — {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--accent-lime)]"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <span>Next Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime-text)]">
                {nextProject.index} — {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </main>
  );
}
