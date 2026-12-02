"use client";

import React from "react";
import { motion } from "motion/react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: "lime" | "orange";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  accent = "lime",
}: SectionHeaderProps) {
  return (
    <div className="relative mb-12 grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
      {/* Animated Wipe Rule */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 h-[1.5px] w-36 origin-left"
        style={{
          backgroundColor:
            accent === "orange" ? "var(--accent-orange)" : "var(--accent-lime)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4 }}
        className="flex items-baseline gap-4 lg:col-span-4"
      >
        <span
          className="font-mono text-4xl font-bold tracking-tighter sm:text-5xl"
          style={{
            color:
              accent === "orange"
                ? "var(--accent-orange)"
                : "var(--accent-lime-text)",
          }}
        >
          {index}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
          // {eyebrow}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay: 0.06 }}
        className="lg:col-span-8"
      >
        <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {subtitle}
          </p>
        ) : null}
      </motion.div>
    </div>
  );
}
