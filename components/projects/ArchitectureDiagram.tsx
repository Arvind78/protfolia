"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ArchitectureFlow, ArchitectureNode } from "@/data/projects";

const layerBadgeStyle: Record<ArchitectureNode["layer"], string> = {
  client: "border-[var(--accent-lime)]/60 text-[var(--accent-lime-text)]",
  api: "border-[var(--border-strong)] text-[var(--text-primary)]",
  ai: "border-[var(--accent-orange)]/70 text-[var(--accent-orange)]",
  data: "border-[var(--border-strong)] text-[var(--text-secondary)]",
  infra: "border-[var(--border-hairline)] text-[var(--text-muted)]",
};

export function ArchitectureDiagram({
  architecture,
}: {
  architecture: ArchitectureFlow;
}) {
  const prefersReduced = useReducedMotion();
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    if (prefersReduced || architecture.nodes.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % architecture.nodes.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, architecture.nodes.length]);

  return (
    <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-lime-text)]">
            SYSTEM ARCHITECTURE // ANIMATED WORKFLOW
          </span>
          <h4 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
            {architecture.title}
          </h4>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          STAGE {activeNode + 1} / {architecture.nodes.length}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
        {architecture.summary}
      </p>

      {/* Animated Pipeline Nodes */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-stretch">
        {architecture.nodes.map((node, idx) => {
          const isActive = idx === activeNode;

          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveNode(idx)}
                className={`flex-1 border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[var(--accent-lime)] bg-[var(--bg-elevated)] shadow-[0_0_20px_rgba(200,255,0,0.1)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ${layerBadgeStyle[node.layer]}`}
                  >
                    {node.layer}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive
                        ? "font-bold text-[var(--accent-lime-text)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-3 font-display text-sm font-bold text-[var(--text-primary)]">
                  {node.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {node.sublabel}
                </p>
              </button>

              {idx < architecture.nodes.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 lg:px-0.5"
                >
                  <motion.div
                    animate={
                      !prefersReduced && isActive
                        ? { x: [0, 3, 0], opacity: [0.6, 1, 0.6] }
                        : { x: 0, opacity: 0.45 }
                    }
                    transition={{ duration: 0.85, repeat: Infinity }}
                  >
                    <ArrowRight
                      className={`h-4 w-4 rotate-90 lg:rotate-0 ${
                        isActive
                          ? "text-[var(--accent-lime-text)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    />
                  </motion.div>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step-by-step execution */}
      <ol className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-5 md:grid-cols-2">
        {architecture.steps.map((step, idx) => (
          <li
            key={step}
            className={`flex items-start gap-3 border-l-2 pl-3 text-xs leading-relaxed transition-colors sm:text-sm ${
              idx === activeNode
                ? "border-[var(--accent-lime)] text-[var(--text-primary)]"
                : "border-transparent text-[var(--text-secondary)]"
            }`}
          >
            <span className="mt-0.5 font-mono text-[11px] font-bold text-[var(--accent-lime-text)]">
              [{idx + 1}]
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
