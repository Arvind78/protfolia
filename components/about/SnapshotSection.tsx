"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile, type SnapshotMetric } from "@/data/profile";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TiltCard } from "@/components/ui/TiltCard";

function MetricDisplay({ metric }: { metric: SnapshotMetric }) {
  if (metric.id === "experience") {
    return <AnimatedCounter value={2} suffix="+" />;
  }
  if (metric.id === "promotion") {
    return <AnimatedCounter value={7} suffix="MO" />;
  }
  if (metric.id === "packages") {
    return <AnimatedCounter value={2} padZero />;
  }
  if (metric.id === "roles") {
    return <AnimatedCounter value={4} padZero />;
  }
  if (metric.id === "lighthouse") {
    return (
      <span className="inline-flex items-baseline gap-1 tabular-nums">
        <span className="text-[var(--text-muted)]">5→</span>
        <AnimatedCounter value={97} />
      </span>
    );
  }
  return <span>{metric.value}</span>;
}

export function SnapshotSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Professional Snapshot"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            00 // PROFESSIONAL SNAPSHOT
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-lime-text)]">
            VERIFIED PRODUCTION FACTS
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border border-[var(--border-strong)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
          {profile.snapshotMetrics.map((metric, idx) => {
            const valueColor =
              metric.accent === "lime"
                ? "text-[var(--accent-lime-text)]"
                : metric.accent === "orange"
                  ? "text-[var(--accent-orange)]"
                  : "text-[var(--text-primary)]";

            return (
              <motion.article
                key={metric.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="sm:border-b lg:border-b-0"
              >
                <TiltCard maxTilt={5}>
                  <SpotlightCard
                    accent={metric.accent === "orange" ? "orange" : "lime"}
                    className="group flex h-full flex-col justify-between bg-[var(--bg-surface)]/45 p-6 transition-colors hover:bg-[var(--bg-surface)]"
                  >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                      metric.accent === "orange"
                        ? "bg-[var(--accent-orange)]"
                        : "bg-[var(--accent-lime)]"
                    }`}
                  />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                    <p
                      className={`mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl ${valueColor}`}
                    >
                      <MetricDisplay metric={metric} />
                    </p>
                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                      {metric.label}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {metric.detail}
                  </p>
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
