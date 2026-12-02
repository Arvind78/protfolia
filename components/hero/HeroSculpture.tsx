"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "motion/react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { CyberAgentCard } from "@/components/about/CyberAgentCard";

interface SkillNode {
  id: string;
  code: string;
  title: string;
  stack: string;
  proof: string;
  accent: "lime" | "orange";
  positionClass: string;
}

const skillNodes: SkillNode[] = [
  {
    id: "frontend",
    code: "01 // FE+MOBILE",
    title: "Frontend & Mobile",
    stack: "Next.js · React · Remix · RN · TS",
    proof: "PhilBlocks Web + iOS/Android (LH 5→97)",
    accent: "lime",
    positionClass: "left-3 top-3",
  },
  {
    id: "backend",
    code: "02 // API+SEC",
    title: "Backend & Security",
    stack: "Node · Go · GraphQL · RBAC · Razorpay",
    proof: "4-Role Clerk RBAC + HMAC Webhooks",
    accent: "orange",
    positionClass: "right-3 top-3",
  },
  {
    id: "genai",
    code: "03 // GENAI+RAG",
    title: "GenAI & RAG Engine",
    stack: "FastAPI · LangChain · OpenAI · Pinecone",
    proof: "Citation-Backed RAG + Confidence Gate",
    accent: "orange",
    positionClass: "bottom-3 left-3",
  },
  {
    id: "cloud",
    code: "04 // CLOUD+WEB3",
    title: "Cloud, DevOps & Web3",
    stack: "AWS · Linux · Nginx · Caddy · Arweave",
    proof: "CI/CD Pipelines + Thirdweb + fillblocks",
    accent: "lime",
    positionClass: "bottom-3 right-3",
  },
];

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [webglReady, setWebglReady] = useState(true);
  const [wireframeOnly, setWireframeOnly] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "agent">("3d");
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [autoCycleSkills, setAutoCycleSkills] = useState(true);

  const pointerNormRef = useRef({ x: 0, y: 0 });
  const autoRotateRef = useRef(true);
  const pulseBoostRef = useRef(0);
  const accentModeRef = useRef<"lime" | "orange">("lime");
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    spinX: 0,
    spinY: 0,
  });

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    accentModeRef.current = skillNodes[activeSkillIdx]?.accent ?? "lime";
  }, [activeSkillIdx]);

  useEffect(() => {
    if (!autoCycleSkills || viewMode !== "3d") return;
    const timer = window.setInterval(() => {
      setActiveSkillIdx((prev) => (prev + 1) % skillNodes.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoCycleSkills, viewMode]);

  useEffect(() => {
    if (viewMode !== "3d") return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.65);

    const ambientLight = new THREE.AmbientLight(
      theme === "dark" ? 0xf4f1ea : 0xffffff,
      theme === "dark" ? 0.65 : 0.95
    );
    scene.add(ambientLight);

    const limeLight = new THREE.PointLight(0xc8ff00, 26, 18);
    limeLight.position.set(2.5, 2.2, 3.2);
    scene.add(limeLight);

    const orangeLight = new THREE.PointLight(0xff5c1a, 18, 16);
    orangeLight.position.set(-2.6, -2.0, 2.5);
    scene.add(orangeLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Pulsing inner energy core
    const energyGeom = new THREE.OctahedronGeometry(0.45, 0);
    const energyMat = new THREE.MeshBasicMaterial({
      color: 0xc8ff00,
      wireframe: true,
      transparent: true,
      opacity: 0.82,
    });
    const energyMesh = new THREE.Mesh(energyGeom, energyMat);
    group.add(energyMesh);

    // 2. Glass-like faceted core
    const coreGeom = new THREE.IcosahedronGeometry(1.06, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: theme === "dark" ? 0x1a1f1a : 0xdde3d5,
      metalness: 0.2,
      roughness: 0.14,
      transmission: 0.6,
      transparent: true,
      opacity: wireframeOnly ? 0.12 : 0.9,
      ior: 1.48,
      thickness: 0.9,
      flatShading: true,
      wireframe: wireframeOnly,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    group.add(coreMesh);

    // 3. Geodesic lattice
    const wireGeom = new THREE.IcosahedronGeometry(1.32, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: theme === "dark" ? 0xc8ff00 : 0x365f00,
      wireframe: true,
      transparent: true,
      opacity: theme === "dark" ? 0.78 : 0.8,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    group.add(wireMesh);

    // 4. Outer shard shell
    const shardGeom = new THREE.OctahedronGeometry(1.6, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: theme === "dark" ? 0xf4f1ea : 0x1a1d1a,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const shardMesh = new THREE.Mesh(shardGeom, shardMat);
    group.add(shardMesh);

    // 5. Orbital rings + orbiting satellites
    const ringGeom1 = new THREE.TorusGeometry(1.86, 0.013, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: theme === "dark" ? 0xf4f1ea : 0x181a18,
      transparent: true,
      opacity: 0.36,
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 6;
    group.add(ring1);

    const satGeom = new THREE.OctahedronGeometry(0.11, 0);
    const satMat1 = new THREE.MeshBasicMaterial({ color: 0xc8ff00 });
    const sat1 = new THREE.Mesh(satGeom, satMat1);
    sat1.position.set(1.86, 0, 0);
    ring1.add(sat1);

    const ringGeom2 = new THREE.TorusGeometry(2.1, 0.012, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff5c1a,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.z = Math.PI / 4;
    group.add(ring2);

    const satMat2 = new THREE.MeshBasicMaterial({ color: 0xff5c1a });
    const sat2 = new THREE.Mesh(satGeom, satMat2);
    sat2.position.set(-2.1, 0, 0);
    ring2.add(sat2);

    // 6. Particle constellation
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.95 + ((i * 37) % 100) / 80;
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: theme === "dark" ? 0xc8ff00 : 0x365f00,
      size: 0.038,
      transparent: true,
      opacity: 0.84,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    group.add(particles);

    let rafId = 0;
    let isVisible = true;
    let accumTime = 0;
    let lastStamp = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    const renderFrame = (now: number) => {
      if (!renderer) return;
      const dt = Math.min((now - lastStamp) / 1000, 0.05);
      lastStamp = now;

      if (isVisible) {
        if (autoRotateRef.current) {
          accumTime += dt;
        }

        if (!dragRef.current.active) {
          dragRef.current.spinY += dragRef.current.velY;
          dragRef.current.spinX += dragRef.current.velX;
          dragRef.current.velX *= 0.93;
          dragRef.current.velY *= 0.93;
        }

        const targetRotY =
          pointerNormRef.current.x * 0.55 + dragRef.current.spinY;
        const targetRotX =
          -pointerNormRef.current.y * 0.42 + dragRef.current.spinX;

        group.rotation.y += (targetRotY + accumTime * 0.2 - group.rotation.y) * 0.08;
        group.rotation.x +=
          (targetRotX + Math.sin(accumTime * 0.45) * 0.12 - group.rotation.x) * 0.08;

        pulseBoostRef.current *= 0.92;
        const boost = pulseBoostRef.current;

        const isOrange = accentModeRef.current === "orange";
        energyMat.color.setHex(isOrange ? 0xff5c1a : 0xc8ff00);
        wireMat.color.setHex(
          isOrange ? 0xff5c1a : theme === "dark" ? 0xc8ff00 : 0x365f00
        );

        const pulse = 1 + Math.sin(accumTime * 2.8) * 0.08 + boost * 0.55;
        energyMesh.scale.set(pulse, pulse, pulse);
        energyMesh.rotation.y = accumTime * 0.9 + boost * 2.4;
        energyMesh.rotation.x = accumTime * 0.5;

        const cageScale = 1 + boost * 0.15;
        wireMesh.scale.set(cageScale, cageScale, cageScale);
        wireMesh.rotation.y = -accumTime * 0.26 - boost * 1.4;
        shardMesh.rotation.z = accumTime * 0.16;
        ring1.rotation.z = accumTime * 0.4 + boost * 1.8;
        ring2.rotation.y = -accumTime * 0.34 - boost * 1.5;
        particles.rotation.y = accumTime * 0.08;

        limeLight.intensity = (isOrange ? 12 : 28) + boost * 32;
        orangeLight.intensity = (isOrange ? 30 : 14) + boost * 28;
        limeLight.position.x = 2.2 + pointerNormRef.current.x * 2.8;
        limeLight.position.y = 1.8 + pointerNormRef.current.y * 2.4;

        renderer.render(scene, camera);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      energyGeom.dispose();
      energyMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      shardGeom.dispose();
      shardMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      satGeom.dispose();
      satMat1.dispose();
      satMat2.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer?.dispose();
    };
  }, [theme, wireframeOnly, viewMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setIsDragging(true);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x: px, y: py });
    pointerNormRef.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: -((e.clientY - rect.top) / rect.height - 0.5),
    };

    if (dragRef.current.active) {
      const dx = (e.clientX - dragRef.current.lastX) * 0.012;
      const dy = (e.clientY - dragRef.current.lastY) * 0.012;
      dragRef.current.spinY += dx;
      dragRef.current.spinX += dy;
      dragRef.current.velY = dx * 0.85;
      dragRef.current.velX = dy * 0.85;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    }
  };

  const selectSkillNode = (idx: number) => {
    setActiveSkillIdx(idx);
    setAutoCycleSkills(false);
    pulseBoostRef.current = 0.85;
  };

  if (viewMode === "agent") {
    return (
      <div className="relative">
        <div className="mb-2 flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            Skill Nexus 3D
          </button>
          <button
            type="button"
            onClick={() => setViewMode("agent")}
            className="border border-[var(--accent-lime)] bg-[var(--accent-lime)] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
          >
            Cyber Agent
          </button>
        </div>
        <CyberAgentCard compact />
      </div>
    );
  }

  const activeSkill = skillNodes[activeSkillIdx];

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerMove={handlePointerMove}
      data-cursor="interactive"
      data-cursor-label={isDragging ? "SPIN" : "SKILL NEXUS"}
      className={`border-beam scan-sweep relative flex min-h-[450px] w-full select-none flex-col justify-between overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] sm:min-h-[530px] lg:min-h-[580px] ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Animated Architectural Grid */}
      <div
        aria-hidden="true"
        className="swiss-grid-bg pointer-events-none absolute inset-0 opacity-95"
      />

      {/* Cursor-reactive lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(380px circle at ${pointer.x}% ${pointer.y}%, rgba(200, 255, 0, 0.16), transparent 64%)`,
        }}
      />

      {/* Top Interactive HUD Header */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="relative z-20 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3.5 py-2 backdrop-blur-md"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-lime-text)]">
          + SKILL.NEXUS // 3D ARCHITECTURE
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className="border border-[var(--accent-lime)] bg-[var(--accent-lime)] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]"
          >
            Skill Nexus
          </button>
          <button
            type="button"
            onClick={() => setViewMode("agent")}
            className="border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            Cyber Agent
          </button>
        </div>
      </div>

      {/* Interactive SVG Circuit Diagram + Three.js Core + 4 Skill Hubs */}
      <div className="relative flex flex-1 items-center justify-center">
        {/* SVG Circuit Connectors from Central 3D Core to 4 Skill Corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {/* Top-Left Trace (Frontend) */}
          <path
            d="M 200 200 L 135 125 L 70 72"
            fill="none"
            stroke={activeSkillIdx === 0 ? "#c8ff00" : "rgba(244,241,234,0.16)"}
            strokeWidth={activeSkillIdx === 0 ? "1.6" : "0.9"}
            strokeDasharray="4 4"
          />
          {/* Top-Right Trace (Backend) */}
          <path
            d="M 200 200 L 265 125 L 330 72"
            fill="none"
            stroke={activeSkillIdx === 1 ? "#ff5c1a" : "rgba(244,241,234,0.16)"}
            strokeWidth={activeSkillIdx === 1 ? "1.6" : "0.9"}
            strokeDasharray="4 4"
          />
          {/* Bottom-Left Trace (GenAI) */}
          <path
            d="M 200 200 L 135 275 L 70 328"
            fill="none"
            stroke={activeSkillIdx === 2 ? "#ff5c1a" : "rgba(244,241,234,0.16)"}
            strokeWidth={activeSkillIdx === 2 ? "1.6" : "0.9"}
            strokeDasharray="4 4"
          />
          {/* Bottom-Right Trace (Cloud/Web3) */}
          <path
            d="M 200 200 L 265 275 L 330 328"
            fill="none"
            stroke={activeSkillIdx === 3 ? "#c8ff00" : "rgba(244,241,234,0.16)"}
            strokeWidth={activeSkillIdx === 3 ? "1.6" : "0.9"}
            strokeDasharray="4 4"
          />
          {/* Animated Signal Pulse Dot */}
          <motion.circle
            r="3.5"
            fill={activeSkill.accent === "orange" ? "#ff5c1a" : "#c8ff00"}
            animate={
              activeSkillIdx === 0
                ? { cx: [200, 135, 70], cy: [200, 125, 72] }
                : activeSkillIdx === 1
                  ? { cx: [200, 265, 330], cy: [200, 125, 72] }
                  : activeSkillIdx === 2
                    ? { cx: [200, 135, 70], cy: [200, 275, 328] }
                    : { cx: [200, 265, 330], cy: [200, 275, 328] }
            }
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
          />
        </svg>

        {webglReady ? (
          <div
            ref={containerRef}
            aria-label="Interactive 3D skill architecture core"
            className="relative z-10 h-[320px] w-full sm:h-[380px] lg:h-[420px]"
          />
        ) : (
          <div className="relative z-10 flex h-[320px] w-full items-center justify-center">
            <div className="h-40 w-40 rotate-45 border border-[var(--accent-lime)] bg-[var(--bg-elevated)]/60" />
          </div>
        )}

        {/* 4 Interactive Skill Hub Nodes (Desktop/Tablet Overlay, Clean Zero-Overlap) */}
        {skillNodes.map((node, idx) => {
          const isActive = idx === activeSkillIdx;
          const borderAccent =
            node.accent === "orange"
              ? "border-[var(--accent-orange)]"
              : "border-[var(--accent-lime)]";

          return (
            <button
              key={node.id}
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => selectSkillNode(idx)}
              className={`absolute z-20 hidden max-w-[44%] border px-2.5 py-2 text-left backdrop-blur-md transition-all duration-300 sm:block ${
                node.positionClass
              } ${
                isActive
                  ? `${borderAccent} bg-[var(--bg-elevated)]/95 shadow-[0_0_22px_rgba(200,255,0,0.16)]`
                  : "border-[var(--border-hairline)] bg-[var(--bg-glass)] opacity-85 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[9px] font-bold uppercase tracking-wider"
                  style={{
                    color:
                      node.accent === "orange"
                        ? "var(--accent-orange)"
                        : "var(--accent-lime-text)",
                  }}
                >
                  {node.code}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive
                      ? node.accent === "orange"
                        ? "bg-[var(--accent-orange)]"
                        : "bg-[var(--accent-lime)]"
                      : "bg-[var(--border-strong)]"
                  }`}
                />
              </div>
              <p className="mt-0.5 truncate font-display text-xs font-bold text-[var(--text-primary)]">
                {node.title}
              </p>
              <p className="truncate font-mono text-[9px] text-[var(--text-secondary)]">
                {node.stack}
              </p>
            </button>
          );
        })}
      </div>

      {/* Mobile Skill Node Selector Strip (visible on < sm) */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="relative z-20 grid grid-cols-4 gap-1 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 p-2 sm:hidden"
      >
        {skillNodes.map((node, idx) => (
          <button
            key={node.id}
            type="button"
            onClick={() => selectSkillNode(idx)}
            className={`border py-1.5 font-mono text-[9px] font-bold uppercase ${
              idx === activeSkillIdx
                ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
                : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
            }`}
          >
            {node.id}
          </button>
        ))}
      </div>

      {/* Live Active Skill Proof Readout */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 px-3.5 py-2"
      >
        <div className="min-w-0 flex-1">
          <span
            className="font-mono text-[9px] font-bold uppercase tracking-widest"
            style={{
              color:
                activeSkill.accent === "orange"
                  ? "var(--accent-orange)"
                  : "var(--accent-lime-text)",
            }}
          >
            {activeSkill.title} // PROOF:
          </span>
          <p className="truncate font-mono text-[11px] text-[var(--text-primary)]">
            {activeSkill.proof}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
          {activeSkill.stack}
        </span>
      </div>

      {/* Bottom Interactive Sculpture Controls */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3.5 py-2 backdrop-blur-sm"
      >
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          MODE: {wireframeOnly ? "LATTICE" : "GLASS + LATTICE"}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              pulseBoostRef.current = 1;
            }}
            className="border border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/15 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-lime-text)] transition-colors hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)]"
          >
            Pulse
          </button>
          <button
            type="button"
            onClick={() => setWireframeOnly((v) => !v)}
            className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            {wireframeOnly ? "Glass Core" : "Wireframe"}
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]"
          >
            {autoRotate ? "Pause Orbit" : "Auto Orbit"}
          </button>
        </div>
      </div>
    </div>
  );
}
