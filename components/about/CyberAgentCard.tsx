"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ShieldCheck, Cpu, Radio, Sparkles } from "lucide-react";
import { TextScramble } from "@/components/ui/TextScramble";
import { TiltCard } from "@/components/ui/TiltCard";

interface CyberAgentCardProps {
  compact?: boolean;
}

const agentSpecs = [
  { label: "CLASS", value: "FULL-STACK + GENAI" },
  { label: "BASE", value: "CHITRAKOOT // REMOTE" },
  { label: "CLEARANCE", value: "4-ROLE RBAC · SEC-OPS" },
  { label: "VELOCITY", value: "7MO PROMOTION · 5→97 LH" },
];

export function CyberAgentCard({ compact = false }: CyberAgentCardProps) {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [hudMode, setHudMode] = useState<"hologram" | "tactical" | "natural">(
    "hologram"
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const cycleMode = () => {
    setHudMode((prev) =>
      prev === "hologram"
        ? "tactical"
        : prev === "tactical"
          ? "natural"
          : "hologram"
    );
  };

  return (
    <TiltCard maxTilt={4}>
      <div
        onPointerMove={handlePointerMove}
        data-cursor="interactive"
        data-cursor-label="AGENT HUD"
        className="border-beam scan-sweep relative overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)]"
      >
        {/* Background Cyber Grid + Neon Corner Glows */}
        <div
          aria-hidden="true"
          className="swiss-grid-bg pointer-events-none absolute inset-0 opacity-95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--accent-lime)]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[var(--accent-orange)]/10 blur-3xl"
        />

        {/* Cursor Reactive Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${pointer.x}% ${pointer.y}%, rgba(200, 255, 0, 0.2), transparent 62%)`,
          }}
        />

        {/* Top Sci-Fi Telemetry Header */}
        <div className="relative z-20 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3.5 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-lime)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
              <TextScramble text="AGENT.HUD // AV-01" />
            </span>
          </div>

          <button
            type="button"
            onClick={cycleMode}
            className="border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)]"
          >
            FX: {hudMode.toUpperCase()}
          </button>
        </div>

        {/* Main Cyber Portrait + Holographic Frame */}
        <div className="relative z-10 p-4 sm:p-5">
          <div
            className={`group relative mx-auto overflow-hidden border border-[var(--border-strong)] bg-[#060806] ${
              compact ? "aspect-[4/4.2] max-w-[340px]" : "aspect-[4/4.35]"
            }`}
          >
            {/* Rotating SVG Radar HUD Backdrop */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-12 -top-12 z-10 h-52 w-52 opacity-35"
            >
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="#c8ff00"
                strokeWidth="0.8"
                strokeDasharray="6 6"
              />
              <circle
                cx="100"
                cy="100"
                r="62"
                fill="none"
                stroke="#ff5c1a"
                strokeWidth="0.8"
                strokeDasharray="12 8"
              />
            </motion.svg>

            <Image
              src="/images/arvind.jpg"
              alt="Arvind Varma — Full-Stack & GenAI Engineer"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              priority={compact}
              className={`object-cover object-top transition-all duration-500 group-hover:scale-[1.03] ${
                hudMode === "hologram"
                  ? "contrast-125 saturate-[0.82] brightness-95"
                  : hudMode === "tactical"
                    ? "grayscale contrast-150 brightness-90"
                    : "contrast-100 saturate-100"
              }`}
            />

            {/* Holographic / Tactical Dual-Tone Rim & Grid Mask */}
            {hudMode === "hologram" ? (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,10,8,0.22) 0%, rgba(8,10,8,0.04) 42%, rgba(5,7,5,0.92) 100%), radial-gradient(circle at 86% 14%, rgba(200,255,0,0.28), transparent 46%), radial-gradient(circle at 12% 74%, rgba(255,92,26,0.24), transparent 46%)",
                  }}
                />
                {/* Subtle CRT Horizontal Micro-Lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(200,255,0,0.16) 4px)",
                  }}
                />
              </>
            ) : hudMode === "tactical" ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,25,10,0.25) 0%, rgba(0,0,0,0.1) 45%, rgba(5,7,5,0.94) 100%), radial-gradient(circle at 50% 35%, rgba(200,255,0,0.22), transparent 60%)",
                }}
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25"
              />
            )}

            {/* Animated Corner Targeting Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l-2 border-t-2 border-[var(--accent-lime)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 border-r-2 border-t-2 border-[var(--accent-lime)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b-2 border-l-2 border-[var(--accent-orange)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-orange)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />

            {/* Animated Laser Scan Line */}
            <motion.div
              aria-hidden="true"
              animate={{ top: ["5%", "90%", "5%"] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-3 right-3 z-10 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--accent-lime)] to-transparent opacity-85 shadow-[0_0_12px_var(--accent-lime)]"
            />

            {/* Top Floating Biometric Chips */}
            <div className="pointer-events-none absolute left-4 right-4 top-4 z-10 flex items-center justify-between gap-2">
              <span className="border border-[var(--accent-lime)]/50 bg-black/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[var(--accent-lime)] backdrop-blur-sm">
                ID // ARVIND_78
              </span>
              <span className="border border-[var(--accent-orange)]/70 bg-black/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[var(--accent-orange)] backdrop-blur-sm">
                SYS: ONLINE
              </span>
            </div>

            {/* Bottom Portrait HUD Identity + Live Signal Equalizer */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-lime)]">
                    FULL-STACK / GENAI AGENT
                  </p>
                  <p className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    ARVIND VARMA
                  </p>
                </div>

                {/* Live Animated Audio/Signal Equalizer Bars */}
                <div className="flex items-end gap-1 border border-[var(--accent-lime)]/50 bg-black/80 px-2 py-1.5">
                  {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ scaleY: [0.35, h, 0.45] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        delay: i * 0.14,
                        ease: "easeInOut",
                      }}
                      className="h-4 w-1 origin-bottom bg-[var(--accent-lime)]"
                    />
                  ))}
                  <Cpu className="ml-1 h-3.5 w-3.5 text-[var(--accent-lime)]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Agent Information & Telemetry Matrix */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {agentSpecs.map((spec) => (
              <div
                key={spec.label}
                className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 px-3 py-2 transition-colors hover:border-[var(--accent-lime)]/60"
              >
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {spec.label}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Signal Telemetry Footer */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[10px] text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-lime-text)]" />
              <span>PROD VERIFIED</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
              <span>RAG + WEB3 + CLOUD</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-lime-text)]">
              <Radio className="h-3.5 w-3.5" />
              <span>READY</span>
            </span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
