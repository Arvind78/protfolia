"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Copy, Check, Package, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";

export function OpenSourceSection() {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const openSourceProjects = projects.filter((p) => p.openSourceMeta);

  const copyInstall = async (cmd: string, slug: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedPkg(slug);
      setTimeout(() => setCopiedPkg(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="open-source"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="OPEN SOURCE"
          title="Published NPM Packages"
          subtitle="Reusable TypeScript utilities engineered for MongoDB-to-Arweave synchronization and zero-dependency token generation."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {openSourceProjects.map((pkg, idx) => {
            const meta = pkg.openSourceMeta!;
            const isCopied = copiedPkg === pkg.slug;

            return (
              <motion.article
                key={pkg.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <TiltCard maxTilt={4}>
                  <SpotlightCard
                    accent={pkg.accent}
                    wrapperClassName="border-beam"
                    className="flex h-full flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-lime)]/60 sm:p-8"
                  >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                    <div className="flex items-center gap-2.5">
                      <Package
                        className="h-5 w-5 text-[var(--accent-lime-text)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-lime-text)]">
                        {meta.kind}
                      </span>
                    </div>
                    <span className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {meta.language}
                    </span>
                  </div>

                  <h3 className="mt-5 font-mono text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {meta.packageName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {pkg.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        <span className="h-1.5 w-1.5 bg-[var(--accent-lime)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-4">
                  {/* Install Command */}
                  <div className="flex items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3">
                    <code className="overflow-x-auto font-mono text-xs text-[var(--text-primary)]">
                      $ {meta.installCommand}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyInstall(meta.installCommand, pkg.slug)}
                      aria-label={`Copy ${meta.installCommand}`}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
                    >
                      {isCopied ? (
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

                  {/* Links & Package Verification Note */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub Profile</span>
                      </a>

                      <Link
                        href={`/projects/${pkg.slug}`}
                        className="inline-flex items-center gap-1.5 bg-[var(--accent-lime)] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      NPM: {meta.packageName}
                    </span>
                  </div>
                </div>
                  </SpotlightCard>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
