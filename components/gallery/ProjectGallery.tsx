"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Film,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProjectScreenshot, DeviceFormFactor } from "@/data/projects";

interface ProjectGalleryProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  layout?: "editorial" | "showcase" | "carousel";
  accent?: "lime" | "orange";
}

function DeviceIcon({ device }: { device: DeviceFormFactor }) {
  if (device === "mobile") return <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />;
  if (device === "tablet") return <Tablet className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Monitor className="h-3.5 w-3.5" aria-hidden="true" />;
}

function MockupMedia({
  shot,
  projectTitle,
  onExpand,
  priority = false,
}: {
  shot: ProjectScreenshot;
  projectTitle: string;
  onExpand: () => void;
  priority?: boolean;
}) {
  const isMobile = shot.device === "mobile";
  const isTablet = shot.device === "tablet";
  const media = shot.src ? (
    shot.mediaType === "video" ? (
      <video
        src={shot.src}
        aria-label={shot.alt}
        controls
        playsInline
        preload="metadata"
        className="h-full w-full object-contain"
      />
    ) : (
      <button
        type="button"
        onClick={onExpand}
        aria-label={`Open ${shot.title} viewer`}
        className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-lime)]"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={
            isMobile
              ? "(max-width: 768px) 280px, 300px"
              : "(max-width: 1024px) 100vw, 720px"
          }
          quality={95}
          priority={priority}
          className="object-contain"
        />
      </button>
    )
  ) : (
    <div className="swiss-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <ImagePlus className="h-6 w-6 text-[var(--accent-lime-text)]" aria-hidden="true" />
      <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
        {shot.placeholderLabel}
      </p>
      <p className="mt-1.5 max-w-md text-xs text-[var(--text-secondary)]">
        {shot.caption}
      </p>
      <code className="mt-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)]">
        {shot.expectedPath}
      </code>
    </div>
  );
  return (
    <div
      className={`group mx-auto flex h-full w-full flex-col ${
        isMobile ? "max-w-[300px]" : ""
      }`}
    >
      <div className="flex h-full flex-col border border-[var(--border-strong)] bg-[var(--bg-surface)] transition-colors group-hover:border-[var(--accent-lime)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <DeviceIcon device={shot.device} />
            <span className="truncate">{projectTitle} // {shot.device}</span>
          </div>
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Inspect ${shot.title} in fullscreen`}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--accent-lime-text)]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>

        <div
          className={`relative w-full overflow-hidden bg-[var(--bg-canvas)] ${
            isMobile ? "aspect-[9/17]" : isTablet ? "aspect-[4/3]" : "aspect-[16/10]"
          }`}
        >
          {media}
        </div>
      </div>
      <p className="mt-2.5 text-center font-mono text-[11px] text-[var(--text-primary)]">
        {shot.title}
      </p>
      <p className="mt-1 text-center text-xs text-[var(--text-muted)]">
        {shot.caption}
      </p>
    </div>
  );
}

function MediaCarousel({
  projectTitle,
  device,
  shots,
  accent,
  onExpand,
}: {
  projectTitle: string;
  device: DeviceFormFactor;
  shots: ProjectScreenshot[];
  accent: "lime" | "orange";
  onExpand: (id: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const safeIndex = Math.min(activeIndex, Math.max(shots.length - 1, 0));
  const activeShot = shots[safeIndex];

  if (!activeShot) return null;

  const changeSlide = (direction: -1 | 1) => {
    setActiveIndex(
      (safeIndex + direction + shots.length) % shots.length
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end gap-2">
        <span className="mr-1 font-mono text-[11px] text-[var(--text-muted)]">
          {safeIndex + 1} / {shots.length}
        </span>
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label={`Previous ${device} image`}
          className={`flex h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors ${
            accent === "orange"
              ? "hover:border-[var(--accent-orange)]"
              : "hover:border-[var(--accent-lime)]"
          }`}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label={`Next ${device} image`}
          className={`flex h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors ${
            accent === "orange"
              ? "hover:border-[var(--accent-orange)]"
              : "hover:border-[var(--accent-lime)]"
          }`}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeShot.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
        >
          <MockupMedia
            shot={activeShot}
            projectTitle={projectTitle}
            onExpand={() => onExpand(activeShot.id)}
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ProjectGallery({
  projectTitle,
  screenshots,
  layout = "editorial",
  accent = "lime",
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [deviceFilter, setDeviceFilter] = useState<DeviceFormFactor | "all">("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredShots =
    deviceFilter === "all"
      ? screenshots
      : screenshots.filter((s) => s.device === deviceFilter);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredShots.length - 1));
  const activeShot = filteredShots[safeActiveIndex] ?? screenshots[0];

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % screenshots.length
    );
  }, [screenshots.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + screenshots.length) % screenshots.length
    );
  }, [screenshots.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const desktopShots = screenshots.filter((s) => s.device === "desktop");
  const mobileShots = screenshots.filter((s) => s.device === "mobile");

  const openLightboxById = (id: string) => {
    const idx = screenshots.findIndex((s) => s.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="space-y-5">
      {/* Showcase Layout: 1 large desktop + mobile mockups side-by-side when available */}
      {layout === "showcase" && desktopShots.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div
            className={
              mobileShots.length > 0 ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12"
            }
          >
            <MockupMedia
              shot={desktopShots[0]}
              projectTitle={projectTitle}
              onExpand={() => openLightboxById(desktopShots[0].id)}
            />
          </div>

          {mobileShots.length > 0 ? (
            <div
              className={`grid gap-5 lg:col-span-5 xl:col-span-4 ${
                mobileShots.length >= 2 ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {mobileShots.slice(0, 2).map((mob) => (
                <MockupMedia
                  key={mob.id}
                  shot={mob}
                  projectTitle={projectTitle}
                  onExpand={() => openLightboxById(mob.id)}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : layout === "carousel" ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <MediaCarousel
              projectTitle={projectTitle}
              device="desktop"
              shots={desktopShots}
              accent={accent}
              onExpand={openLightboxById}
            />
          </div>
          <div className="md:col-span-5">
            <MediaCarousel
              projectTitle={projectTitle}
              device="mobile"
              shots={mobileShots}
              accent={accent}
              onExpand={openLightboxById}
            />
          </div>
        </div>
      ) : (
        /* Editorial Interactive Switcher Layout */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "desktop", "tablet", "mobile"] as const).map((dev) => {
                const count =
                  dev === "all"
                    ? screenshots.length
                    : screenshots.filter((s) => s.device === dev).length;
                if (dev !== "all" && count === 0) return null;

                return (
                  <button
                    key={dev}
                    type="button"
                    onClick={() => {
                      setDeviceFilter(dev);
                      setActiveIndex(0);
                    }}
                    className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      deviceFilter === dev
                        ? accent === "orange"
                          ? "border-[var(--accent-orange)] bg-[var(--accent-orange)] font-semibold text-white"
                          : "border-[var(--accent-lime)] bg-[var(--accent-lime)] font-semibold text-[var(--accent-lime-ink)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {dev} ({count})
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {safeActiveIndex + 1} / {filteredShots.length}
            </span>
          </div>

          {activeShot ? (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeShot.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              >
                <MockupMedia
                  shot={activeShot}
                  projectTitle={projectTitle}
                  onExpand={() => openLightboxById(activeShot.id)}
                  priority
                />
              </motion.div>
            </AnimatePresence>
          ) : null}

          {filteredShots.length > 1 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {filteredShots.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${shot.title}`}
                  aria-pressed={idx === safeActiveIndex}
                  className={`group overflow-hidden border text-left transition-colors ${
                    idx === safeActiveIndex
                      ? accent === "orange"
                        ? "border-[var(--accent-orange)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "border-[var(--accent-lime)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span
                    className={`relative block overflow-hidden bg-[var(--bg-canvas)] ${
                      shot.device === "mobile" ? "aspect-[9/16]" : "aspect-[16/10]"
                    }`}
                  >
                    {shot.src && shot.mediaType !== "video" ? (
                      <Image
                        src={shot.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 220px"
                        quality={75}
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-[var(--accent-lime-text)]">
                        {shot.mediaType === "video" ? (
                          <Film className="h-6 w-6" aria-hidden="true" />
                        ) : (
                          <ImagePlus className="h-6 w-6" aria-hidden="true" />
                        )}
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2 p-2.5 font-mono text-[10px] leading-snug sm:text-[11px]">
                    <DeviceIcon device={shot.device} />
                    <span className="min-w-0 truncate">{shot.title}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      {lightboxIndex !== null && screenshots[lightboxIndex] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} media viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-white">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-lime)]">
                {projectTitle} // {screenshots[lightboxIndex].device.toUpperCase()}
              </span>
              <h4 className="font-display text-lg font-bold">
                {screenshots[lightboxIndex].title}
              </h4>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen viewer"
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative my-6 flex flex-1 items-center justify-center overflow-hidden">
            {screenshots[lightboxIndex].src ? screenshots[lightboxIndex].mediaType === "video" ? (
              <video
                src={screenshots[lightboxIndex].src}
                aria-label={screenshots[lightboxIndex].alt}
                controls
                playsInline
                preload="metadata"
                className="max-h-[72vh] max-w-full"
              />
            ) : (
              <div className="relative h-full max-h-[72vh] w-full max-w-5xl">
                <Image
                  src={screenshots[lightboxIndex].src!}
                  alt={screenshots[lightboxIndex].alt}
                  fill
                  sizes="100vw"
                  quality={95}
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex max-w-xl flex-col items-center justify-center border border-white/20 bg-white/5 p-10 text-center text-white">
                <ImagePlus className="h-9 w-9 text-[var(--accent-lime)]" />
                <p className="mt-4 font-mono text-sm font-semibold uppercase tracking-wider">
                  {screenshots[lightboxIndex].placeholderLabel}
                </p>
                <p className="mt-2 text-sm text-white/70">
                  {screenshots[lightboxIndex].caption}
                </p>
                <code className="mt-4 border border-white/20 bg-black/50 px-3 py-1.5 font-mono text-xs text-white/80">
                  {screenshots[lightboxIndex].expectedPath}
                </code>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-white">
            <p className="font-mono text-xs text-white/70">
              {screenshots[lightboxIndex].caption}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous media"
                className="flex h-9 w-9 items-center justify-center border border-white/25 hover:border-[var(--accent-lime)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs">
                {lightboxIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next media"
                className="flex h-9 w-9 items-center justify-center border border-white/25 hover:border-[var(--accent-lime)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
