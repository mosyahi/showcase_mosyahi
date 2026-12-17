"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Command, ExternalLink, Sparkles } from "lucide-react";
import { APPS, UI_COPY, type AppProject } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function HeroConstellation() {
  const { lang, setCommandOpen, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].hero;
  const [hoveredApp, setHoveredApp] = useState<AppProject>(APPS[0]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 58 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${s.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < stars.length; j++) {
          const o = stars[j];
          const dx = s.x - o.x;
          const dy = s.y - o.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Precomputed orbital node positions (6 apps around center)
  const orbitAngles = [-90, -30, 30, 90, 150, 210];

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 bg-grid-pattern"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      />

      {/* Ambient Aurora Blobs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/18 blur-[120px] animate-aurora" />
      <div className="pointer-events-none absolute bottom-0 right-1/5 h-[380px] w-[380px] rounded-full bg-violet-600/18 blur-[120px] animate-aurora-delayed" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        {/* Left: Kinetic Typography */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {copy.status}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {copy.titleLine1}{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              {copy.titleAccent}
            </span>{" "}
            <span className="block mt-1">{copy.titleLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {copy.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#apps"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:scale-[1.02] hover:shadow-cyan-500/40"
            >
              <Sparkles className="h-4 w-4" />
              {copy.ctaExplore}
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="glass-card inline-flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-cyan-400/50"
            >
              <Command className="h-4 w-4 text-cyan-400" />
              {copy.ctaCommand}
              <kbd className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                Ctrl+K
              </kbd>
            </button>
          </motion.div>
        </div>

        {/* Right: Interactive Orbital Constellation Hub */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center lg:col-span-5"
        >
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[400px] sm:w-[400px]">
            {/* Outer decorative rings */}
            <div className="absolute inset-4 rounded-full border border-dashed border-[var(--border-subtle)]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 rounded-full border border-cyan-400/20"
            />
            <div className="absolute inset-24 rounded-full border border-violet-400/15" />

            {/* Center Core: mosyahi.my.id */}
            <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/25 via-blue-600/20 to-violet-600/30 p-3 text-center backdrop-blur-xl border border-cyan-400/35 shadow-[0_0_50px_rgba(6,182,212,0.25)]">
              <span className="font-display text-2xl font-bold tracking-tight">M</span>
              <span className="font-mono text-[10px] text-cyan-300">mosyahi.my.id</span>
            </div>

            {/* 6 Orbital App Nodes */}
            {APPS.map((app, idx) => {
              const angleRad = (orbitAngles[idx] * Math.PI) / 180;
              const radius = 148;
              const x = Math.cos(angleRad) * radius;
              const y = Math.sin(angleRad) * radius;
              const isActive = hoveredApp.id === app.id;

              return (
                <motion.button
                  key={app.id}
                  type="button"
                  onMouseEnter={() => setHoveredApp(app)}
                  onFocus={() => setHoveredApp(app)}
                  onClick={() => setSelectedApp(app)}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: isActive ? 1.12 : 1 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                  }}
                  className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center rounded-2xl px-3 py-2 backdrop-blur-xl transition-all border ${
                    isActive
                      ? "bg-[#0d1222]/95 border-cyan-400/70 shadow-[0_0_25px_rgba(34,211,238,0.35)]"
                      : "glass-card hover:border-white/30"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo}`}
                  />
                  <span className="mt-1 font-display text-xs font-semibold whitespace-nowrap">
                    {app.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Active Node Live Card */}
          <motion.div
            key={hoveredApp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-card mt-2 w-full max-w-md rounded-2xl p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${hoveredApp.accentFrom} ${hoveredApp.accentTo}`}
                />
                <span className="font-display text-sm font-bold">{hoveredApp.name}</span>
                <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                  {hoveredApp.version}
                </span>
              </div>
              <a
                href={hoveredApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400 hover:underline"
              >
                {hoveredApp.subdomain}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {hoveredApp.tagline[lang]}
            </p>
            <div className="mt-2 font-mono text-[10px] text-[var(--text-muted)]">
              {copy.orbitHint}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
