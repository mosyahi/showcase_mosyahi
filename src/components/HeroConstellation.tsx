"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGyroListener } from "@/lib/useGyroTilt";
import {
  ArrowDownRight,
  Command,
  Cpu,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Maximize2,
  Orbit,
  Sparkles,
  TrainFront,
} from "lucide-react";
import { APPS, UI_COPY, type AppProject } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

const APP_ICONS: Record<AppProject["id"], React.ComponentType<{ className?: string }>> = {
  jabotransit: TrainFront,
  anteroid: Orbit,
  mydevice: Cpu,
  urusin: FileCheck2,
  ruangortu: HeartPulse,
  catsimulasi: GraduationCap,
};

export function HeroConstellation() {
  const { lang, setCommandOpen, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].hero;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeApp = APPS[activeIdx];

  // Auto-cycle smoothly unless hovered
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % APPS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  // 3D Tilt on hover, click/tap, and phone gyroscope
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 220, damping: 20 });

  useGyroListener(({ x, y }) => {
    mx.set(x * 0.5);
    my.set(y * 0.5);
  });

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Subtle Apple-style Mesh Ambient Glows */}
      <div className="pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-cyan-500/18 blur-[130px] animate-aurora" />
      <div className="pointer-events-none absolute bottom-10 right-1/6 h-[400px] w-[400px] rounded-full bg-violet-500/18 blur-[130px] animate-aurora-delayed" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left: Apple-inspired Kinetic Typography */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-xs text-cyan-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {copy.status}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl xl:text-6xl"
          >
            {copy.titleLine1}{" "}
            <span className="animate-liquid-text bg-gradient-to-r from-cyan-300 via-blue-400 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              {copy.titleAccent}
            </span>{" "}
            <span className="mt-1 block">{copy.titleLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {copy.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#apps"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-8px_rgba(56,189,248,0.6)]"
            >
              <span className="pointer-events-none absolute inset-x-2 top-0.5 h-1/3 rounded-full bg-gradient-to-b from-white/40 to-transparent" />
              <Sparkles className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{copy.ctaExplore}</span>
              <ArrowDownRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setCommandOpen(true)}
              className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-cyan-400/50"
            >
              <Command className="h-4 w-4 text-cyan-400" />
              {copy.ctaCommand}
              <kbd className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                Ctrl+K
              </kbd>
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Floating iOS / visionOS Frosted Glass Widget Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            mx.set(0);
            my.set(0);
          }}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - rect.left) / rect.width - 0.5);
            my.set((e.clientY - rect.top) / rect.height - 0.5);
          }}
          onPointerDown={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 1.35);
            my.set(((e.clientY - rect.top) / rect.height - 0.5) * 1.35);
          }}
          style={{ perspective: 1200 }}
          className="relative lg:col-span-6"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            whileTap={{ scale: 0.985 }}
            className="liquid-glass relative overflow-hidden rounded-[32px] p-5 sm:p-6"
          >
            {/* iOS Top Window Status Strip */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  Spatial App Preview
                </span>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                0{activeIdx + 1} / 0{APPS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.id}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <AppMiniPreview appId={activeApp.id} tall />

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full bg-gradient-to-r ${activeApp.accentFrom} ${activeApp.accentTo} px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white`}
                      >
                        {activeApp.badge[lang]}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {activeApp.version}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold">{activeApp.name}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {activeApp.tagline[lang]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedApp(activeApp)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[var(--text-primary)] transition hover:border-cyan-400/60"
                      aria-label="Inspect app"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                    <a
                      href={activeApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r ${activeApp.accentFrom} ${activeApp.accentTo} text-white shadow-lg transition hover:scale-105`}
                      aria-label={`Open ${activeApp.name}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Live Subdomain Pill */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-3.5 py-2 font-mono text-[11px]">
                  <span className="truncate text-cyan-300">{activeApp.subdomain}</span>
                  <div className="flex items-center gap-2 text-[10px] text-[var(--text-muted)]">
                    {activeApp.metrics.slice(0, 2).map((m) => (
                      <span key={m.label.en} className="rounded-md bg-white/10 px-2 py-0.5 text-white">
                        {m.value}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* iOS Squircle App Selector Strip */}
            <div className="mt-5 grid grid-cols-6 gap-2 border-t border-white/10 pt-4">
              {APPS.map((app, idx) => {
                const Icon = APP_ICONS[app.id];
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative flex flex-col items-center rounded-2xl p-2 transition ${
                      isSelected ? "bg-white/12" : "hover:bg-white/[0.06]"
                    }`}
                  >
                    <div
                      className={`relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${app.accentFrom} ${app.accentTo} text-white shadow-md transition-transform duration-300 ${
                        isSelected ? "scale-110 ring-2 ring-white/70" : "opacity-80 group-hover:opacity-100"
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-x-1 top-0.5 h-1/3 rounded-t-lg bg-gradient-to-b from-white/40 to-transparent" />
                      <Icon className="relative z-10 h-4 w-4" />
                    </div>
                    <span className="mt-1.5 hidden max-w-full truncate font-mono text-[9px] text-[var(--text-secondary)] sm:block">
                      {app.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
