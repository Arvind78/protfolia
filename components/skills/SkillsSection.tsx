"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Layout,
  Server,
  Database,
  Sparkles,
  Cloud,
  Blocks,
  Wrench,
  Search,
  X,
} from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const iconMap: Record<
  SkillCategory["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  layout: Layout,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  cloud: Cloud,
  blocks: Blocks,
  wrench: Wrench,
};

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const [query, setQuery] = useState("");
  const prefersReduced = useReducedMotion();

  const totalSkillsCount = useMemo(
    () => skillCategories.reduce((sum, c) => sum + c.items.length, 0),
    []
  );

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .filter((cat) => selectedId === "all" || cat.id === selectedId)
      .map((cat) => {
        if (!q) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            (item.context?.toLowerCase().includes(q) ?? false) ||
            cat.title.toLowerCase().includes(q)
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedId, query]);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="TECHNICAL SKILLS"
          title="Categorized Engineering Matrix"
          subtitle="Production stack organized across seven architectural layers — zero arbitrary percentage bars, only real technologies shipped in production."
        />

        {/* Control Bar: Bordered Search + Domain Tabs */}
        <div className="mb-8 space-y-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <label htmlFor="skill-search" className="sr-only">
                Filter technical skills
              </label>
              <div className="flex items-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] transition-colors focus-within:border-[var(--accent-lime)]">
                <Search
                  className="ml-3 h-4 w-4 shrink-0 text-[var(--accent-lime-text)]"
                  aria-hidden="true"
                />
                <input
                  id="skill-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter stack (e.g. Go, LangChain, Nginx, Prisma)..."
                  className="w-full bg-transparent px-3 py-2 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear skill search"
                    className="mr-2 flex h-6 w-6 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-muted)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <span className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-[var(--accent-lime-text)]">
                {totalSkillsCount} Core Skills
              </span>
              <span>{skillCategories.length} Layers</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by engineering domain"
            className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              onClick={() => setSelectedId("all")}
              className={`relative border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                selectedId === "all"
                  ? "border-[var(--accent-lime)] font-bold text-[var(--accent-lime-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {selectedId === "all" ? (
                <motion.span
                  layoutId="skill-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-[var(--accent-lime)]"
                />
              ) : null}
              <span className="relative z-10">All Layers</span>
            </button>

            {skillCategories.map((cat) => {
              const active = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(cat.id)}
                  className={`relative border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? "border-[var(--accent-lime)] font-bold text-[var(--accent-lime-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="skill-tab-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[var(--accent-lime)]"
                    />
                  ) : null}
                  <span className="relative z-10">
                    {cat.index} {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural 12-Column Swiss Row Matrix */}
        {visibleCategories.length === 0 ? (
          <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-display text-lg font-bold text-[var(--text-primary)]">
              No matching skills found for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedId("all");
              }}
              className="mt-4 bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
            >
              Reset Skill Filter
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-strong)] bg-[var(--bg-surface)]/40">
            {visibleCategories.map((category, idx) => {
              const Icon = iconMap[category.iconName];
              const isAiOrCloud =
                category.id === "ai-genai" || category.id === "cloud-devops";

              return (
                <motion.article
                  key={category.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                >
                  <SpotlightCard
                    accent={isAiOrCloud ? "orange" : "lime"}
                    className="grid grid-cols-1 lg:grid-cols-12"
                  >
                    {/* Left Layer Metadata (4 cols) */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span
                              className="font-mono text-xs font-bold tracking-widest"
                              style={{
                                color: isAiOrCloud
                                  ? "var(--accent-orange)"
                                  : "var(--accent-lime-text)",
                              }}
                            >
                              LAYER {category.index}
                            </span>
                            <span className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                              {category.items.length} TECH
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {category.subtitle}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--accent-lime-text)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    {/* Right Tactile Skill Grid (8 cols) */}
                    <div className="p-5 sm:p-6 lg:col-span-8">
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                        {category.items.map((item) => (
                          <div
                            key={item.name}
                            className="group/item flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-lime)] hover:bg-[var(--bg-elevated)]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                                {item.name}
                              </span>
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 bg-[var(--border-strong)] transition-colors group-hover/item:bg-[var(--accent-lime)]"
                              />
                            </div>
                            {item.context ? (
                              <span className="mt-1 font-mono text-[10px] text-[var(--text-muted)] group-hover/item:text-[var(--text-secondary)]">
                                {item.context}
                              </span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
