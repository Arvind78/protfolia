"use client";

import React, { useEffect, useState } from "react";

/**
 * Dual-reticle precision desktop cursor with contextual micro-labels
 * (strictly hidden on touch devices).
 */
export function CustomCursor() {
  const [dot, setDot] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setRing({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setDot({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelEl = target?.closest<HTMLElement>("[data-cursor-label]");
      const interactive = target?.closest("a, button, [data-cursor='interactive']");
      setActive(Boolean(interactive || labelEl));
      setLabel(labelEl?.dataset.cursorLabel ?? null);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      {/* Outer Trailing Reticle */}
      <div
        className="fixed flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200"
        style={{
          left: `${ring.x}px`,
          top: `${ring.y}px`,
          width: label ? "62px" : active ? "42px" : "24px",
          height: label ? "62px" : active ? "42px" : "24px",
          borderColor: active ? "var(--accent-lime)" : "var(--border-strong)",
          backgroundColor: label
            ? "rgba(200, 255, 0, 0.16)"
            : active
              ? "rgba(200, 255, 0, 0.08)"
              : "transparent",
        }}
      >
        {label ? (
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--accent-lime-text)]">
            {label}
          </span>
        ) : null}
      </div>

      {/* Inner Precision Core Dot */}
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-lime)]"
        style={{
          left: `${dot.x}px`,
          top: `${dot.y}px`,
        }}
      />
    </div>
  );
}
