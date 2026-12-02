"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  X,
  ArrowRight,
  Download,
  Sun,
  Moon,
  Copy,
  Check,
  Terminal,
} from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/layout/ThemeProvider";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Study" | "Quick Action";
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

export const OPEN_COMMAND_PALETTE_EVENT = "open-arvind-command-palette";

export function CommandPalette() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
    };
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: "nav-about",
        group: "Navigate",
        title: "01 // About & Timeline",
        subtitle: "Architecture philosophy & compact timeline",
        keywords: "about bio timeline",
        run: () => router.push("/#about"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        title: "02 // Work Experience",
        subtitle: "Cadillacs Full-Stack & Frontend interactive resume",
        keywords: "experience cadillacs resume work",
        run: () => router.push("/#experience"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        title: "03 // Featured Projects",
        subtitle: "PhilBlocks, Playrz, RAG Assistant & NPM packages",
        keywords: "projects portfolio case study",
        run: () => router.push("/#projects"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        title: "04 // Technical Skills Matrix",
        subtitle: "7 architectural engineering layers",
        keywords: "skills stack tech",
        run: () => router.push("/#skills"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        title: "07 // Contact & Hiring",
        subtitle: "Direct email, phone, and brief dispatch",
        keywords: "contact hire email phone",
        run: () => router.push("/#contact"),
      },
    ];

    const projectCommands: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Study",
      title: `${p.index} // ${p.title}`,
      subtitle: p.category,
      keywords: `${p.title} ${p.category} ${p.technologies.join(" ")}`,
      run: () => router.push(`/projects/${p.slug}`),
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "act-pdf",
        group: "Quick Action",
        title: "Download Resume (PDF)",
        subtitle: "Arvind_Varma_Resume.pdf",
        keywords: "download resume pdf cv",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.contact.resumePdfPath;
          a.download = profile.contact.resumeFileName;
          a.click();
        },
      },
      {
        id: "act-web-resume",
        group: "Quick Action",
        title: "Open Interactive Web Resume",
        subtitle: "/resume print-ready view",
        keywords: "resume web print",
        run: () => router.push("/resume"),
      },
      {
        id: "act-theme",
        group: "Quick Action",
        title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: "Toggle editorial color theme",
        keywords: "theme dark light mode switch",
        run: () => toggleTheme(),
      },
      {
        id: "act-copy-email",
        group: "Quick Action",
        title: copiedEmail ? "Email Copied!" : `Copy Email (${profile.contact.email})`,
        subtitle: "Copy direct recruiter contact address",
        keywords: "copy email gmail contact",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.contact.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            // ignore
          }
        },
      },
      {
        id: "act-github",
        group: "Quick Action",
        title: "Open GitHub Profile",
        subtitle: profile.contact.github,
        keywords: "github code repos",
        run: () => window.open(profile.contact.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-linkedin",
        group: "Quick Action",
        title: "Open LinkedIn Profile",
        subtitle: "Connect with Arvind Varma",
        keywords: "linkedin profile",
        run: () => window.open(profile.contact.linkedin, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...actionCommands, ...projectCommands, ...navCommands];
  }, [router, theme, toggleTheme, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));

  const execute = (item: CommandItem) => {
    item.run();
    if (item.id !== "act-copy-email" && item.id !== "act-theme") {
      setOpen(false);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[safeIdx]) {
      e.preventDefault();
      execute(filtered[safeIdx]);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="border-beam w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5">
              <Terminal className="h-4 w-4 text-[var(--accent-lime-text)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, project, or action (e.g. philblocks, pdf, theme)..."
                className="w-full bg-transparent font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="border border-[var(--border-hairline)] p-1 text-[var(--text-muted)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
              {filtered.length === 0 ? (
                <div className="p-8 text-center font-mono text-xs text-[var(--text-muted)]">
                  No commands match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => execute(item)}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors ${
                        active
                          ? "bg-[var(--bg-elevated)]"
                          : "bg-transparent hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                            item.group === "Case Study"
                              ? "border-[var(--accent-lime)]/60 text-[var(--accent-lime-text)]"
                              : item.group === "Quick Action"
                                ? "border-[var(--accent-orange)]/60 text-[var(--accent-orange)]"
                                : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                          }`}
                        >
                          {item.group}
                        </span>
                        <div>
                          <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </p>
                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-[var(--accent-lime-text)]">
                        {item.id === "act-pdf" ? (
                          <Download className="h-3.5 w-3.5" />
                        ) : item.id === "act-theme" ? (
                          theme === "dark" ? (
                            <Sun className="h-3.5 w-3.5" />
                          ) : (
                            <Moon className="h-3.5 w-3.5" />
                          )
                        ) : item.id === "act-copy-email" ? (
                          copiedEmail ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
                <span>ESC Close</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[var(--accent-lime-text)]">
                <Search className="h-3 w-3" />
                <span>ARVIND.CMD</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
