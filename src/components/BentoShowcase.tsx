"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGyroListener } from "@/lib/useGyroTilt";
import { ArrowUpRight, Check, Copy, Maximize2 } from "lucide-react";
import { APPS, UI_COPY, type AppProject, type CategoryId } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

function SpotlightCard({ app }: { app: AppProject }) {
  const { lang, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].bento;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const [copied, setCopied] = useState(false);

  // 3D Tilt on hover, click/tap, and phone gyroscope
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 250, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 250, damping: 22 });

  useGyroListener(({ x, y }) => {
    mx.set(x * 0.45);
    my.set(y * 0.45);
  });

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(app.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div style={{ perspective: 1100 }} className={app.bentoSpan ?? ""}>
      <motion.article
        style={{ rotateX, rotateY }}
        whileTap={{ scale: 0.98 }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          setMousePos({ x, y, active: true });
          mx.set(x / rect.width - 0.5);
          my.set(y / rect.height - 0.5);
        }}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 1.4);
          my.set(((e.clientY - rect.top) / rect.height - 0.5) * 1.4);
        }}
        onPointerLeave={() => {
          setMousePos((p) => ({ ...p, active: false }));
          mx.set(0);
          my.set(0);
        }}
        onClick={() => setSelectedApp(app)}
        className="group relative h-full cursor-pointer overflow-hidden rounded-[28px] glass-card p-5 transition-colors duration-300 hover:border-white/30"
      >
        {/* Liquid Glass Specular Glare Sweep */}
        <div
          className="pointer-events-none absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: mousePos.active
              ? `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, ${app.accentHex}30, rgba(255,255,255,0.08) 35%, transparent 65%)`
              : "none",
          }}
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div>
            {/* Top bar */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo} px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm`}
                >
                  {app.badge[lang]}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {app.version}
                </span>
              </div>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                {app.platform[lang]}
              </span>
            </div>

            <AppMiniPreview appId={app.id} />

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold tracking-tight">{app.name}</h3>
                <span className="truncate font-mono text-[11px] text-cyan-400">
                  {app.subdomain}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {app.tagline[lang]}
              </p>
            </div>

            {/* Tech pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {app.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    {copy.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {copy.copyUrl}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedApp(app);
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-white/35 hover:text-[var(--text-primary)]"
              >
                <Maximize2 className="h-3 w-3" />
                {copy.details}
              </button>
            </div>

            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo} px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition hover:scale-105`}
            >
              {copy.visit}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function BentoShowcase() {
  const { lang } = useApp();
  const copy = UI_COPY[lang].bento;
  const [category, setCategory] = useState<CategoryId>("all");

  const filteredApps =
    category === "all" ? APPS : APPS.filter((a) => a.category === category);

  const categories: CategoryId[] = ["all", "3d", "tools", "life"];

  return (
    <section id="apps" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-400">
              {copy.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* iOS Segmented Liquid Glass Filter Pills */}
          <div className="liquid-glass grid w-full grid-cols-2 gap-1.5 rounded-2xl p-1.5 sm:inline-flex sm:w-auto sm:rounded-full sm:p-1">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-center text-xs font-semibold whitespace-nowrap transition-colors sm:rounded-full sm:px-4 ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25 sm:rounded-full"
                    />
                  )}
                  {copy.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredApps.map((app) => (
            <SpotlightCard key={app.id} app={app} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
