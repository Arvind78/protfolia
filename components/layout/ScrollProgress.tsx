"use client";

import React from "react";
import { motion, useScroll, useReducedMotion } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent-lime)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
