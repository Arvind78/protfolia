"use client";

import React, { useState } from "react";
import { motion, useScroll, useVelocity, useSpring, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";

interface TickerItem {
  name: string;
  tag: "FE" | "BE" | "DB" | "AI" | "OPS" | "WEB3";
}

const primaryRow: TickerItem[] = [
  { name: "NEXT.JS", tag: "FE" },
  { name: "REACT", tag: "FE" },
  { name: "TYPESCRIPT", tag: "FE" },
  { name: "REACT NATIVE", tag: "FE" },
  { name: "REMIXJS", tag: "FE" },
  { name: "NODE.JS", tag: "BE" },
  { name: "GO", tag: "BE" },
  { name: "PYTHON", tag: "BE" },
  { name: "FASTAPI", tag: "BE" },
  { name: "GRAPHQL", tag: "BE" },
  { name: "POSTGRESQL", tag: "DB" },
  { name: "MONGODB", tag: "DB" },
  { name: "REDIS", tag: "DB" },
  { name: "PRISMA", tag: "DB" },
  { name: "LANGCHAIN", tag: "AI" },
  { name: "LANGGRAPH", tag: "AI" },
  { name: "PINECONE", tag: "AI" },
  { name: "OPENAI API", tag: "AI" },
  { name: "DOCKER", tag: "OPS" },
  { name: "AWS EC2 & S3", tag: "OPS" },
  { name: "NGINX", tag: "OPS" },
  { name: "CADDY", tag: "OPS" },
  { name: "THIRDWEB", tag: "WEB3" },
  { name: "ARWEAVE", tag: "WEB3" },
];

const capabilityRow: string[] = [
  "REST & GRAPHQL APIS",
  "CLERK AUTH & 4-ROLE RBAC",
  "RAZORPAY HMAC WEBHOOKS",
  "CITATION-BACKED RAG",
  "CONFIDENCE FALLBACKS",
  "LINUX + NGINX + CADDY SSL",
  "GITHUB ACTIONS CI/CD",
  "SENTRY & POSTHOG TELEMETRY",
  "LIGHTHOUSE 5 → 97",
  "DELTA-DIFF ARWEAVE SYNC",
];

const tagAccent: Record<TickerItem["tag"], string> = {
  FE: "border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/10 text-[var(--accent-lime-text)]",
  BE: "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]",
  DB: "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
  AI: "border-[var(--accent-orange)]/60 bg-[var(--accent-orange)]/10 text-[var(--accent-orange)]",
  OPS: "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
  WEB3: "border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/10 text-[var(--accent-lime-text)]",
};

export function TechTicker() {
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 320,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);

  const track1 = [...primaryRow, ...primaryRow];
  const track2 = [...capabilityRow, ...capabilityRow];

  return (
    <section
      aria-label="Core engineering technologies and capabilities"
      className="relative w-full overflow-hidden border-y border-[var(--border-strong)] bg-[var(--bg-surface)]/80"
    >
      {/* Top Row: Tech Stack with Domain Marking Tags */}
      <div className="relative flex items-center border-b border-[var(--border-hairline)] py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--bg-surface)] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--bg-surface)] to-transparent sm:w-24"
        />

        <motion.div
          style={{ skewX }}
          data-paused={paused ? "true" : "false"}
          className="animate-ticker items-center gap-3 px-4"
        >
          {track1.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="group flex shrink-0 items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 transition-colors hover:border-[var(--accent-lime)]"
            >
              <span
                className={`border px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest ${tagAccent[item.tag]}`}
              >
                {item.tag}
              </span>
              <span className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Row: Reverse Capabilities Stream + Inline Control */}
      <div className="relative flex items-center bg-[var(--bg-canvas)]/70 py-2.5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play marquee ticker" : "Pause marquee ticker"}
          className="relative z-20 ml-3 flex shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] sm:ml-6"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 text-[var(--accent-lime-text)]" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 text-[var(--accent-lime-text)]" />
              <span>Live</span>
            </>
          )}
        </button>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent sm:w-20"
          />

          <div
            data-paused={paused ? "true" : "false"}
            className="animate-ticker-reverse items-center gap-6 px-4"
          >
            {track2.map((cap, idx) => (
              <div
                key={`${cap}-${idx}`}
                className="flex shrink-0 items-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]"
              >
                <span className="whitespace-nowrap">{cap}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-orange)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
