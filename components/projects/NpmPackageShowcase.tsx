"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Play,
  Pause,
  RotateCcw,
  Terminal,
  Copy,
  Check,
  ArrowDown,
  Activity,
} from "lucide-react";
import type { NpmPackageDemo, NpmFlowStep } from "@/data/projects";

interface NpmPackageShowcaseProps {
  demo: NpmPackageDemo;
  accent?: "lime" | "orange";
}

function getLineColor(type: NpmFlowStep["lineType"]) {
  switch (type) {
    case "cmd":
      return "text-[var(--accent-lime-text)]";
    case "diff":
      return "text-[var(--accent-orange)]";
    case "success":
      return "text-[var(--accent-lime-text)] font-semibold";
    case "telemetry":
      return "text-[var(--text-primary)]";
    default:
      return "text-[var(--text-secondary)]";
  }
}

export function NpmPackageShowcase({
  demo,
  accent = "lime",
}: NpmPackageShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const totalSteps = demo.steps.length;

  useEffect(() => {
    if (!isPlaying || prefersReduced || totalSteps === 0) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % totalSteps);
    }, 1700);

    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReduced, totalSteps]);

  const handleCopy = async (text: string, target: "code" | "cmd") => {
    try {
      await navigator.clipboard.writeText(text);
      if (target === "code") {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1600);
      } else {
        setCopiedCmd(true);
        setTimeout(() => setCopiedCmd(false), 1600);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  const progressPct = ((activeStep + 1) / Math.max(1, totalSteps)) * 100;
  const accentColor =
    accent === "orange" ? "var(--accent-orange)" : "var(--accent-lime)";
  const accentTextClass =
    accent === "orange"
      ? "text-[var(--accent-orange)]"
      : "text-[var(--accent-lime-text)]";

  return (
    <div className="border border-[var(--border-strong)] bg-[var(--bg-canvas)]">
      {/* Video-style Transport Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: accent === "orange" ? "var(--accent-orange)" : "var(--accent-lime-text)" }}
          >
            <Activity className="h-3 w-3" aria-hidden="true" />
            <span>{isPlaying ? "LIVE FLOW PLAYBACK" : "PAUSED"}</span>
          </span>
          <span className="hidden font-mono text-xs text-[var(--text-secondary)] sm:inline">
            {demo.packageName} // Interactive Flow &amp; Output Simulation
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause flow animation" : "Play flow animation"}
            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveStep(0);
              setIsPlaying(true);
            }}
            aria-label="Replay flow animation"
            className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Scrub Progress Track */}
      <div className="h-[3px] w-full bg-[var(--bg-surface)]">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%`, backgroundColor: accentColor }}
        />
      </div>

      {/* Main Split: Animated Flow Diagram (Left) + Usage & Animated Output Result (Right) */}
      <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Animated Flow Diagram */}
        <div className="swiss-grid-bg p-5 sm:p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${accentTextClass}`}>
              {demo.flowTitle}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              STEP {activeStep + 1} / {totalSteps}
            </span>
          </div>

          <div className="space-y-2">
            {demo.steps.map((step, idx) => {
              const isCurrent = idx === activeStep;
              const isCompleted = idx < activeStep;

              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStep(idx);
                      setIsPlaying(false);
                    }}
                    className={`relative flex w-full items-center justify-between gap-3 border p-3.5 text-left transition-all duration-300 ${
                      isCurrent
                        ? "border-[var(--accent-lime)] bg-[var(--bg-elevated)] shadow-[0_0_24px_rgba(200,255,0,0.12)]"
                        : isCompleted
                          ? "border-[var(--border-strong)] bg-[var(--bg-surface)]/80"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[10px] font-bold transition-colors ${
                          isCurrent
                            ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                            : isCompleted
                              ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-lime-text)]"
                              : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {step.title.replace(/^\d+\.\s*/, "")}
                        </p>
                        <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {step.detail}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isCurrent
                          ? "border-[var(--accent-lime)]/70 bg-[var(--accent-lime)]/15 text-[var(--accent-lime-text)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                      }`}
                    >
                      {step.metricBadge}
                    </span>
                  </button>

                  {idx < totalSteps - 1 ? (
                    <div className="flex items-center justify-center py-0.5">
                      <motion.div
                        animate={
                          !prefersReduced && isCurrent
                            ? { y: [0, 3, 0], opacity: [0.6, 1, 0.6] }
                            : { y: 0, opacity: isCompleted ? 0.9 : 0.35 }
                        }
                        transition={{ duration: 0.9, repeat: Infinity }}
                      >
                        <ArrowDown
                          className={`h-3.5 w-3.5 ${
                            isCurrent || isCompleted
                              ? accentTextClass
                              : "text-[var(--text-muted)]"
                          }`}
                          aria-hidden="true"
                        />
                      </motion.div>
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right: Package Usage + Animated Output Result Diagram */}
        <div className="flex flex-col justify-between gap-5 bg-[var(--bg-surface)]/45 p-5 sm:p-6 lg:col-span-6">
          {/* Install + Code Usage */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {demo.usageTitle}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(demo.installCommand, "cmd")}
                className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                {copiedCmd ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--accent-lime-text)]" />
                    <span>Copied npm cmd</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{demo.installCommand}</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative border border-[var(--border-strong)] bg-[var(--bg-canvas)]">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3.5 py-2 font-mono text-[10px] text-[var(--text-muted)]">
                <span>example.ts</span>
                <button
                  type="button"
                  onClick={() => handleCopy(demo.codeSnippet, "code")}
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-lime-text)]"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                <code>{demo.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Animated Output Result Terminal */}
          <div className="border border-[var(--border-strong)] bg-[var(--bg-canvas)]">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)]">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-lime-text)]" />
                <span>{demo.outputTitle}</span>
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                stdout // live stream
              </span>
            </div>

            <div className="space-y-2 p-4 font-mono text-xs">
              {demo.steps.map((step, idx) => {
                const visible = idx <= activeStep;
                const isLatest = idx === activeStep;

                return (
                  <motion.div
                    key={step.id}
                    initial={false}
                    animate={{
                      opacity: visible ? 1 : 0.18,
                      x: visible ? 0 : -4,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`flex items-start justify-between gap-3 border-l-2 pl-3 py-0.5 ${
                      isLatest
                        ? "border-[var(--accent-lime)] bg-[var(--bg-surface)]/70"
                        : visible
                          ? "border-[var(--border-strong)]"
                          : "border-transparent"
                    }`}
                  >
                    <span className={`break-words ${getLineColor(step.lineType)}`}>
                      {step.terminalLine}
                    </span>
                    <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                      {visible ? "DONE" : "WAIT"}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
