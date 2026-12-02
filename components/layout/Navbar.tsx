"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X, Sun, Moon, ArrowUpRight, FileText, Command } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { profile } from "@/data/profile";
import { OPEN_COMMAND_PALETTE_EVENT } from "./CommandPalette";

const navLinks = [
  { id: "about", href: "/#about", label: "About", index: "01" },
  { id: "experience", href: "/#experience", label: "Experience", index: "02" },
  { id: "projects", href: "/#projects", label: "Projects", index: "03" },
  { id: "skills", href: "/#skills", label: "Skills", index: "04" },
  { id: "education", href: "/#education", label: "Education", index: "05" },
  { id: "contact", href: "/#contact", label: "Contact", index: "06" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const sec of sections) observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-md"
          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram / Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 font-mono text-xs tracking-widest"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-sm font-bold text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--accent-lime)] group-hover:bg-[var(--accent-lime)] group-hover:text-[var(--accent-lime-ink)]">
            AV
          </span>
          <span className="hidden font-semibold uppercase text-[var(--text-primary)] sm:inline">
            Arvind Varma
          </span>
        </Link>

        {/* Desktop Nav with Active Section Indicator */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-baseline gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 border border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/10"
                  />
                ) : null}
                <span
                  className={`relative z-10 text-[10px] ${
                    isActive
                      ? "text-[var(--accent-lime-text)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {item.index}
                </span>
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Command className="h-3 w-3 text-[var(--accent-lime-text)]" aria-hidden="true" />
            <span>K</span>
          </button>

          <Link
            href={profile.contact.resumePath}
            className="hidden items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <Link
            href="/#contact"
            className="hidden items-center gap-1 bg-[var(--accent-lime)] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            <span>Hire / Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-6 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5 font-mono text-sm uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[var(--accent-lime-text)]">
                    {item.index}
                  </span>
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link
                  href={profile.contact.resumePath}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 border border-[var(--border-strong)] py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-[var(--accent-lime)] py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
