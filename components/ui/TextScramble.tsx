"use client";

import React, { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/#+";

interface TextScrambleProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

export function TextScramble({
  text,
  className = "",
  triggerOnHover = true,
}: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runScramble = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    let frame = 0;
    const totalFrames = Math.max(18, text.length * 1.6);

    const step = () => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "/" || char === "-") return char;
          if (idx < revealCount) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame < totalFrames) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    const t = window.setTimeout(runScramble, 120);
    return () => {
      window.clearTimeout(t);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
