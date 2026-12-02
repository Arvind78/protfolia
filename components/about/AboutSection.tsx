"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CyberAgentCard } from "./CyberAgentCard";

const engineeringPillars = [
  "Full-Stack Development",
  "Frontend Architecture",
  "Backend Systems",
  "API Engineering",
  "Generative AI & RAG",
  "Cloud & Linux Infra",
  "End-to-End Ownership",
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  return (
    <section
      id="about"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="ABOUT ME"
          title="Architecture, Intelligence & Product Ownership"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Headline + Sci-Fi Cyber Agent Dossier */}
          <div className="lg:col-span-5">
            <div className="space-y-8 lg:sticky lg:top-24">
              <motion.h3
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45 }}
                className="font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem]"
              >
                {profile.aboutHeadline}
              </motion.h3>

              <CyberAgentCard />

              <div className="border-t border-[var(--border-hairline)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Core Engineering Scope
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {engineeringPillars.map((pillar, idx) => (
                    <motion.span
                      key={pillar}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
                    >
                      {pillar}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & Scroll-Driven Timeline */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Compact Professional Timeline with Scroll Progress Spine */}
            <div
              ref={timelineRef}
              className="mt-12 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                  Compact Professional Timeline
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  2018 — PRESENT
                </span>
              </div>

              <div className="relative pl-6">
                {/* Base Track */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-0 top-2 w-[1px] bg-[var(--border-hairline)]"
                />
                {/* Scroll-Animated Spine */}
                {!prefersReduced ? (
                  <motion.span
                    aria-hidden="true"
                    style={{ scaleY: scrollYProgress }}
                    className="absolute bottom-2 left-0 top-2 w-[2px] origin-top bg-[var(--accent-lime)]"
                  />
                ) : null}

                <ol className="space-y-6">
                  {profile.aboutTimeline.map((item, idx) => (
                    <motion.li
                      key={item.period + item.title}
                      initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-[var(--bg-canvas)] bg-[var(--accent-lime)]"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-lime-text)]">
                        {item.period}
                      </span>
                      <h4 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {item.context}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
