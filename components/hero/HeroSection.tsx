"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroSculpture } from "./HeroSculpture";
import { TechTicker } from "./TechTicker";
import { HeroCanvasBg } from "./HeroCanvasBg";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TextScramble } from "@/components/ui/TextScramble";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="hero-atmosphere relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <HeroCanvasBg />
      {/* Swiss Architectural Metadata Bar */}
      <div className="relative z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/55">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] sm:px-6 lg:px-8">
          <span>LOC // CHITRAKOOT, IN (REMOTE READY)</span>
          <span className="hidden sm:inline">
            DISCIPLINE // FULL-STACK &amp; GENAI SYSTEMS
          </span>
          <span className="text-[var(--accent-lime-text)]">
            PORTFOLIO // EDITION 2026
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column — Editorial Pitch */}
          <div className="lg:col-span-7">
            {/* Availability Status */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-lime)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
                <TextScramble text={profile.availability} />
              </span>
            </motion.div>

            {/* Name & Role Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-l-2 border-[var(--accent-lime)] pl-4"
            >
              <span className="font-display text-lg font-bold tracking-wider text-[var(--text-primary)] sm:text-xl">
                <TextScramble text={profile.name.toUpperCase()} />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                // {profile.role.toUpperCase()}
              </span>
            </motion.div>

            {/* Large Masked Staggered Editorial Headline */}
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[0.96] tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              {profile.heroHeadline.map((line, idx) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      idx === 1 ? "text-editorial-outline" : ""
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Short Introduction */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  href="#projects"
                  data-cursor-label="EXPLORE"
                  className="inline-flex items-center gap-2.5 bg-[var(--accent-lime)] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--border-strong)]"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={profile.contact.resumePdfPath}
                  download={profile.contact.resumeFileName}
                  data-cursor-label="PDF"
                  className="inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.46 }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Connect:
              </span>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profile.contact.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column — 3D Technical Sculpture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroSculpture />
          </motion.div>
        </div>
      </div>

      {/* Bottom Scrolling Technology Ticker */}
      <TechTicker />
    </section>
  );
}
