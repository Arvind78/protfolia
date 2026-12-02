"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  accent?: "lime" | "orange";
}

export function SpotlightCard({
  children,
  className = "",
  wrapperClassName = "",
  accent = "lime",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const glowColor =
    accent === "orange"
      ? "rgba(255, 92, 26, 0.14)"
      : "rgba(200, 255, 0, 0.12)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative h-full overflow-hidden ${wrapperClassName}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className={`relative z-10 h-full ${className}`}>{children}</div>
    </div>
  );
}
