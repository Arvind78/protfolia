"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Command, ArrowUp, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { OPEN_COMMAND_PALETTE_EVENT } from "./CommandPalette";

export function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 320);
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 border border-[var(--border-strong)] bg-[var(--bg-glass)] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex"
        >
          <span className="border-r border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] font-bold tabular-nums text-[var(--accent-lime-text)]">
            {scrollPct}%
          </span>

          <Link
            href="/#projects"
            className="px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            Projects
          </Link>
          <Link
            href="/#skills"
            className="px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            Skills
          </Link>
          <Link
            href="/#contact"
            className="px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            Contact
          </Link>

          <a
            href={profile.contact.resumePdfPath}
            download={profile.contact.resumeFileName}
            className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]"
          >
            <Download className="h-3 w-3 text-[var(--accent-lime-text)]" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={openPalette}
            className="inline-flex items-center gap-1.5 bg-[var(--accent-lime)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="flex h-7 w-7 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
