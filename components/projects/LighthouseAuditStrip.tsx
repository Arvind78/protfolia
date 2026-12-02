"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

function GaugeRing({
  label,
  value,
  fromValue,
  accent,
}: {
  label: string;
  value: number;
  fromValue?: number;
  accent: string;
}) {
  const prefersReduced = useReducedMotion();
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - value / 100);

  return (
    <div className="flex items-center gap-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
      <div className="relative h-12 w-12 shrink-0">
        <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90">
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="3.5"
          />
          <motion.circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="butt"
            strokeDasharray={circumference}
            initial={
              prefersReduced
                ? { strokeDashoffset: dashOffset }
                : { strokeDashoffset: circumference }
            }
            whileInView={{ strokeDashoffset: dashOffset }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-[var(--text-primary)]">
          {value}
        </span>
      </div>

      <div>
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {label}
        </span>
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {fromValue !== undefined ? `Lifted ${fromValue} → ${value}` : `Score ${value}/100`}
        </span>
      </div>
    </div>
  );
}

export function LighthouseAuditStrip() {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      <GaugeRing
        label="Lighthouse Performance"
        fromValue={5}
        value={97}
        accent="var(--accent-lime)"
      />
      <GaugeRing
        label="Accessibility Audit"
        value={90}
        accent="var(--accent-orange)"
      />
    </div>
  );
}
